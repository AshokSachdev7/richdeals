const { PrismaClient } = require('@prisma/client'); const p = new PrismaClient();
const D = '9 December 2026'; const fmt = n => n.toLocaleString('en-IN');
const rows = [
  { id: 15171, price: 999, mrp: 2499, name: 'Portronics SoundDrum 1 12W Portable Bluetooth Speaker', what: 'A 12 W portable Bluetooth 5.3 speaker with TWS pairing and a bass-focused driver, rated 4.1 out of 5 from about 14,600 ratings.' },
  { id: 15059, price: 990, mrp: 4999, name: 'Beetel Volte PB20 20000mAh 22.5W Fast Charging Power Bank', what: 'A 20000mAh power bank with 22.5 W fast charging and three ports, rated 4.0 out of 5 from about 500 ratings.' },
  { id: 10263, price: 153, mrp: 270, name: 'MILTON Oscar 1 Litre Fridge Water Bottles (Pack of 6)', what: 'A set of six reusable, BPA-free 1-litre plastic fridge bottles, rated 4.0 out of 5 from about 1,780 ratings.' },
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
