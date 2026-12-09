const { PrismaClient } = require('@prisma/client'); const p = new PrismaClient();
const D = '9 December 2026'; const fmt = n => n.toLocaleString('en-IN');
const rows = [
  { id: 4848, price: 199, mrp: 475, name: "Lakme 9 to 5 Eyeconic Curling Mascara (Deep Black)", what: "A lightweight, water-resistant curling mascara with a curved brush, rated 4.1 out of 5 from about 11,500 ratings." },
  { id: 13354, price: 565, mrp: 1799, name: "Amazon Basics 6-inch Axial Fan, 22W, 7 Blades", what: "A 22 W window or wall-mount exhaust-style axial fan with a 135 mm sweep and 7 blades, rated 3.8 out of 5." },
  { id: 16242, price: 1799, mrp: 3500, name: "Crompton DS 500 BLKX 500W Mixer Grinder (3 Jars)", what: "A 500 W mixer grinder with a Powertron motor and three stainless steel jars, rated 4.1 out of 5 from about 3,600 ratings." },
  { id: 3262, price: 117, mrp: 379, name: "Smart and Handsome Men Bright Charge Face Wash (150 g)", what: "A 150 g brightening face wash for men, rated 4.1 out of 5 from about 1,700 ratings." },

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
