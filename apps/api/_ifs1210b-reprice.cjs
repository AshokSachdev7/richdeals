const { PrismaClient } = require('@prisma/client'); const p = new PrismaClient();
const D = '10 December 2026'; const fmt = n => n.toLocaleString('en-IN');
const rows = [
 {
  "id": 7545,
  "price": 513,
  "mrp": 1429,
  "name": "Havells 9W LED B22 Bulb, Warm White (Pack of 10)",
  "what": "A pack of ten 9 W warm white B22 LED bulbs with up to 4 kV surge protection, rated 4.0 out of 5."
 },
 {
  "id": 18298,
  "price": 99,
  "mrp": 299,
  "name": "ETSAP Japanese Formula Massage Gel for Joint and Muscle Pain (Pack of 2 x 100 g)",
  "what": "A pack of two 100 g non-greasy massage gels with arnica and mugwort extracts, for back, neck, knee and leg aches. It is a cosmetic massage gel, not a medicine; see a doctor for persistent pain."
 },
 {
  "id": 16308,
  "price": 99,
  "mrp": 320,
  "name": "Panasonic 3W Hybrid LED Square Downlight, 4000K Natural White",
  "what": "A 3 W square surface or recessed LED downlight rated at 100 lumens per watt with fluctuation protection, in 4000K natural white."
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
