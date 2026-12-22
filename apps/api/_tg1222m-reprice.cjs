// Pin reprice pass 2 (2026-12-15): the 14 held back by pass 1. M.R.P. from PDP .a-text-price consistent with savings%;
// stale ₹ figures in the copy fixed explicitly, then the price/MRP swap + ₹ guard + PriceHistory.
const { PrismaClient } = require('@prisma/client'); const p = new PrismaClient(); const fmt = n => n.toLocaleString('en-IN');
const rows = [ // id, newPrice, newMrp, [pre-replacements]
 [16680, 209, 465, []], [18664, 1599, 7199, []],
];
(async () => { const out = [], slugs = [];
  for (const [id, np, nm, pre] of rows) {
    const d = await p.deal.findUnique({ where: { id }, select: { slug: true, title: true, description: true, howTo: true, price: true, mrp: true, discountPct: true } });
    const off = Math.round((1 - np / nm) * 100);
    const sw = s => { if (s == null) return s; let t = s.replace(/,?\s*(?:—\s*)?(?:or |roughly |about |works out to )?₹[\d.,]+ per (?:100 ?(?:ml|g)|ml|g|unit|piece)/g, ''); for (const [a, b] of pre) t = t.split(a).join(b);
      t = t.split('₹' + fmt(d.price)).join('@@P@@').split('₹' + d.price).join('@@P@@');
      if (d.mrp) t = t.split('₹' + fmt(d.mrp)).join('@@M@@').split('₹' + d.mrp).join('@@M@@');
      if (d.discountPct != null) t = t.split(`${d.discountPct}% Off`).join(`${off}% Off`).split(`${d.discountPct}% off`).join(`${off}% off`).split(`${d.discountPct}% below`).join(`${off}% below`);
      return t.split('@@P@@').join('₹' + fmt(np)).split('@@M@@').join('₹' + fmt(nm)); };
    const title = sw(d.title), description = sw(d.description), howTo = Array.isArray(d.howTo) ? d.howTo.map(sw) : d.howTo;
    const bad = [...(title + description + JSON.stringify(howTo || '')).matchAll(/₹([\d,]+)/g)].map(m => +m[1].replace(/,/g, '')).filter(v => ![np, nm, 19800].includes(v) || (v === 19800 && id !== 979));
    if (bad.length) { out.push(`${id} SKIP guard ${[...new Set(bad)]}`); continue; }
    if (process.argv[2] !== 'dry') { await p.deal.update({ where: { id }, data: { price: np, mrp: nm, discountPct: off, title, description, howTo } }); await p.priceHistory.create({ data: { dealId: id, price: np } }); }
    out.push(`${id} ${d.price}->${np} mrp ${d.mrp}->${nm} ${off}%`); slugs.push(d.slug);
  }
  out.forEach(x => console.log(x)); console.log(slugs.join(' ')); await p.$disconnect(); })();
