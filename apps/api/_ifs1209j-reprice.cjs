const { PrismaClient } = require('@prisma/client'); const p = new PrismaClient();
const D = '9 December 2026';
const rows = [
  { id: 18, price: 379, mrp: 649, off: 42,
    title: 'Vector X Unisex Compression Sports Shorts (Navy) at ₹379 (42% Off) – Amazon',
    description: `**Vector X unisex compression shorts (navy) are ₹379 on Amazon, 42% below the ₹649 M.R.P.** **What it is:** Body-fit compression bottoms for cycling, swimming, skating and gym sessions, rated 4.0 out of 5. **Worth knowing:** The price can differ by size, and stock was low when checked. Live Amazon price was ₹379 against an M.R.P. of ₹649 (42% off, in stock) when checked on Amazon.in on ${D}.`,
    howTo: ['Tap “Get Deal” to open the product on Amazon.', 'Pick your size and check the price shows ₹379.', 'Add to cart and check out.'] },
  { id: 8687, price: 449, mrp: 3499, off: 87,
    title: 'HAMMER Drop X1 5W Bluetooth Speaker at ₹449 (87% Off) – Amazon',
    description: `**HAMMER Drop X1 5W Bluetooth speaker is ₹449 on Amazon, 87% below the ₹3,499 M.R.P.** **What it is:** A compact speaker with Bluetooth 6.0, twin pairing for stereo with a second unit, a 52 mm driver and up to 32 hours of playtime, rated 4.2 out of 5 from about 780 ratings. Live Amazon price was ₹449 against an M.R.P. of ₹3,499 (87% off, in stock) when checked on Amazon.in on ${D}.`,
    howTo: ['Tap “Get Deal” to open the product on Amazon.', 'Check the price shows ₹449 before adding to cart.', 'Add to cart and check out.'] },
];
(async () => { for (const r of rows) {
  const ok = [r.price, r.mrp]; const f = [...(r.title + r.description + r.howTo).matchAll(/₹([\d,]+)/g)].map(m => +m[1].replace(/,/g, ''));
  if (f.some(v => !ok.includes(v))) throw new Error('₹ guard ' + r.id);
  await p.deal.update({ where: { id: r.id }, data: { price: r.price, mrp: r.mrp, discountPct: r.off, title: r.title, description: r.description, howTo: r.howTo } });
  await p.priceHistory.create({ data: { dealId: r.id, price: r.price } });
  console.log(JSON.stringify(await p.deal.findUnique({ where: { id: r.id }, select: { id: true, price: true, mrp: true, discountPct: true, slug: true, status: true } })));
} await p.$disconnect(); })();
