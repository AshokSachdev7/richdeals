const { PrismaClient } = require('@prisma/client'); const p = new PrismaClient();
const D = '10 December 2026'; const fmt = n => n.toLocaleString('en-IN');
const rows = [
 {
  "id": 17521,
  "price": 2699,
  "mrp": 8990,
  "name": "boAt Rockerz 650 Pro Wireless Headphones with Dolby Audio",
  "what": "Over-ear Bluetooth headphones with Dolby Audio, touch and swipe controls, up to 80 hours of playback, dual pairing and two ENx mics for calls, rated 4.2 out of 5 from about 5,100 ratings."
 },
 {
  "id": 16640,
  "price": 349,
  "mrp": 1499,
  "name": "Ant MASTER10 Wired Keyboard and Mouse Combo",
  "what": "A full-size 104-key wired membrane keyboard with a 1200 DPI optical mouse, plug-and-play over USB for Windows, Mac and Linux, rated 3.3 out of 5."
 },
 {
  "id": 1563,
  "price": 921,
  "mrp": 1645,
  "name": "Philips Showerproof Body Groomer for Men",
  "what": "A showerproof, bi-directional body groomer with a skin-safe guard for body and intimate grooming, rated 4.0 out of 5 from about 46,000 ratings."
 }
];
(async () => { for (const r of rows) {
  const off = Math.round((1 - r.price / r.mrp) * 100);
  const title = `${r.name} at ₹${fmt(r.price)} (${off}% Off) – Amazon`;
  const description = `**${r.name} is ₹${fmt(r.price)} on Amazon, ${off}% below the ₹${fmt(r.mrp)} M.R.P.** **What it is:** ${r.what} Live Amazon price was ₹${fmt(r.price)} against an M.R.P. of ₹${fmt(r.mrp)} (${off}% off, in stock) when checked on Amazon.in on ${D}.`;
  const howTo = ['Tap “Get Deal” to open the product on Amazon.', `Check the price shows ₹${fmt(r.price)} before adding to cart.`, 'Add to cart and check out.'];
  const f = [...(title + description + howTo).matchAll(/₹([\d,]+)/g)].map(m => +m[1].replace(/,/g, ''));
  if (f.some(v => ![r.price, r.mrp].includes(v))) throw new Error('₹ guard ' + r.id);
  await p.deal.update({ where: { id: r.id }, data: { price: r.price, mrp: r.mrp, discountPct: off, title, description, howTo } });
  await p.priceHistory.create({ data: { dealId: r.id, price: r.price } });
  console.log(JSON.stringify(await p.deal.findUnique({ where: { id: r.id }, select: { id: true, price: true, mrp: true, discountPct: true, slug: true, status: true } })));
} await p.$disconnect(); })();
