const { PrismaClient } = require('@prisma/client'); const p = new PrismaClient();
const D = '9 December 2026'; const fmt = n => n.toLocaleString('en-IN');
const rows = [
  { id: 10105, price: 99, mrp: 499, name: "Portronics Toad 101 Wired Optical Mouse (1200 DPI)", what: "A plug-and-play wired mouse with a 1200 DPI optical sensor and a 1.25 m cable, rated 4.1 out of 5 from about 4,700 ratings." },
  { id: 8274, price: 599, mrp: 3999, name: "Beetel Volte PB10 10000mAh 22.5W Fast Charging Power Bank", what: "A 10000mAh power bank with 22.5 W fast charging, rated 4.0 out of 5." },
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
