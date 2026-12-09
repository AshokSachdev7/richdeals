const { PrismaClient } = require('@prisma/client'); const p = new PrismaClient();
const D = '9 December 2026'; const fmt = n => n.toLocaleString('en-IN');
const rows = [
  { id: 17553, price: 119, mrp: 450, name: "Electronic Spices 2-inch Tweeter Speaker (Pack of 2)", what: "A pair of 2-inch car or home-audio tweeters rated up to 80 W and 20 kHz, rated 3.4 out of 5 from about 680 ratings." },
  { id: 13228, price: 599, mrp: 1999, name: "Safari Thrive 36L School Backpack for Girls", what: "A 36-litre two-compartment school bag from Safari, rated 4.4 out of 5." },
  { id: 16461, price: 578, mrp: 1560, name: "PHILIPS 5W Lumos LED Desk Light", what: "A 3-in-1 5 W LED study lamp with adjustable brightness and Philips EyeComfort technology, rated 4.4 out of 5." },
  { id: 15531, price: 2868, mrp: 7648, name: "ZEBRONICS Zeb-V19HD 18.5-inch HD LED Monitor with HDMI and VGA", what: "An 18.5-inch 1366 x 768 LED monitor with HDMI and VGA inputs, a basic second screen for home or office use." },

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
