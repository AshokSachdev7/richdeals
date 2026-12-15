// Pin reprice 2026-12-15: refresh PriceHistory (priceValidUntil) on the GSC-proven top-100.
// same price -> PriceHistory row only; changed -> in-place ₹/% swap in existing copy + ₹ guard + PriceHistory.
const { PrismaClient } = require('@prisma/client'); const p = new PrismaClient(); const fs = require('fs');
const S = process.argv[2]; const DRY = process.argv[3] === 'dry';
const fmt = n => n.toLocaleString('en-IN');
const same = JSON.parse(fs.readFileSync(S + '/pins-same.json', 'utf8'));
const read = {}; fs.readFileSync(S + '/pins-read.txt', 'utf8').trim().split(/\s+/).forEach(x => { const [a, pr, s, f] = x.split('|'); read[a] = { p: +pr || null, s: +s || null, f }; });
(async () => {
  let ph = 0, rep = 0; const skip = [];
  for (const id of same) { if (!DRY) await p.priceHistory.create({ data: { dealId: id, price: (await p.deal.findUnique({ where: { id }, select: { price: true } })).price } }); ph++; }
  const pins = JSON.parse(fs.readFileSync(S + '/pins.json', 'utf8'));
  for (const x of pins) {
    const r = read[x.pid]; if (!r || !r.p || r.f.includes('U') || r.p === x.price) continue;
    const d = await p.deal.findUnique({ where: { id: x.id }, select: { title: true, description: true, howTo: true, price: true, mrp: true, discountPct: true } });
    const mrp = d.mrp; const off = Math.round((1 - r.p / mrp) * 100);
    if (r.s && Math.abs(off - r.s) > 2) { skip.push(`${x.id} mrp-mismatch off${off} vs pdp${r.s}`); continue; }
    const swap = s => s == null ? s : s.split('₹' + fmt(d.price)).join('₹' + fmt(r.p)).split('₹' + d.price).join('₹' + fmt(r.p))
      .split(`${d.discountPct}% Off`).join(`${off}% Off`).split(`${d.discountPct}% off`).join(`${off}% off`);
    const title = swap(d.title), description = swap(d.description), howTo = Array.isArray(d.howTo) ? d.howTo.map(swap) : d.howTo;
    const vals = [...(title + description + JSON.stringify(howTo || '')).matchAll(/₹([\d,]+)/g)].map(m => +m[1].replace(/,/g, ''));
    const bad = vals.filter(v => ![r.p, mrp].includes(v));
    if (bad.length) { skip.push(`${x.id} guard ${[...new Set(bad)].join(',')}`); continue; }
    if (!DRY) { await p.deal.update({ where: { id: x.id }, data: { price: r.p, discountPct: off, title, description, howTo } }); await p.priceHistory.create({ data: { dealId: x.id, price: r.p } }); }
    rep++;
  }
  console.log((DRY ? 'DRY ' : '') + 'pricehistory-only', ph, 'repriced', rep, 'skipped', skip.length); skip.forEach(s => console.log(' ', s));
  await p.$disconnect();
})();
