import {PrismaClient} from '@prisma/client';const p=new PrismaClient();
const fmt=n=>n.toLocaleString('en-IN');const off=(a,b)=>Math.round((1-a/b)*100);
const guard=(s,ok)=>{for(const m of s.matchAll(/₹([\d,]+)/g)){const v=+m[1].replace(/,/g,'');if(!ok.includes(v))throw new Error('₹ guard '+v)}};
const D='9 December 2026';const I='https://m.media-amazon.com/images/I/';
const slugify=s=>s.toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const az=(asin,price,mrp,name,img,blurb)=>{const o=off(price,mrp);return{slug:slugify(name).slice(0,80).replace(/-$/,'')+'-'+asin.toLowerCase(),title:`${name} at ₹${fmt(price)} (${o}% Off) – Amazon`,
 description:`${name} is selling for ₹${fmt(price)} on Amazon, down from an M.R.P. of ₹${fmt(mrp)}, ${o}% off (checked on Amazon.in on ${D}, in stock). ${blurb} Amazon prices change often, so confirm the final price on the product page before you pay.`,
 howTo:['Tap the Get Deal button to open the product on Amazon.in.',`Check the price shows ₹${fmt(price)}.`,'Add it to your cart and check out.'],
 image:I+img+'._SL1500_.jpg',store:'Amazon',price,mrp,discountPct:o,productId:asin,affiliateUrl:`https://www.amazon.in/dp/${asin}?tag=ashoksachdev-21`,status:'live'}};
const deals=[
 az('B0HTVGQZQG',299,1299,'Anti-Slip Cushion Noodle Bath Mat (40 x 60 cm)','81My-wRkRaL','It is a 40 x 60 cm anti-slip noodle-texture mat for a bathroom or kitchen doorway. It is a new listing with no ratings yet.'),
 az('B0HDF398X5',699,4999,'X79 Bluetooth 5.4 Wireless Earbuds with AI ENC and 50H Playtime','61b371LfWSL','It is a budget TWS pair with Bluetooth 5.4, ENC calling, a 30 ms low-latency gaming mode, Type-C fast charging and IPX5 sweat resistance. It has very few ratings so far, so read the reviews before buying.'),
 az('B07RLTQ33K',707,1195,'Borosil Cookfresh 1.8 L Stainless Steel Deep Kadhai with Lid','51NgKgaiU5L','It is a 1.8 litre stainless steel deep kadhai with a lid for curries and gravies, rated 4.0 out of 5 from over 600 ratings.'),
 az('B0HDZG5S89',3538,4449,'Crompton Wave Star 400 mm Pedestal Fan (White-Blue)','61PP0SZ4wAL','It is a 400 mm high-air-delivery pedestal fan from Crompton. Stock was low when checked.'),
 az('B0CR3M65LJ',2092,7500,'Wipro Garnet 12W Round LED Panel Light, Warm White (Pack of 10)','71MCUjBdtGL','It is a pack of ten 12 W recessed round panels in 2700K warm white for false ceilings, with a 125 mm cutout.'),
 az('B0F3PGMP6Z',1554,7900,'Wipro Garnet 6W Slim COB Downlight, Cool Day White (Pack of 10)','71XdKzD962L','It is a pack of ten 6 W slim COB downlights in 6500K cool day white, with adjustable optics for false ceilings or cabinets.'),
 az('B0GZNHPT9F',1399,4998,'Wipro Garnet 5 m LED Profile Strip Light, Warm White (Pack of 2)','71dlPotcHfL','It is a pack of two 5-metre, 5 mm ultra-slim LED profile strips in 2700K warm white, 120 LEDs per metre, with 3M adhesive backing.'),
 az('B0BDG88QBM',1072,3560,'Wipro Garnet 12W Wave Spotlight, Cool White (Pack of 4)','71koRefSSXL','It is a pack of four 12 W cool white spotlights from Wipro Garnet for accent and ceiling lighting.'),
 az('B0CR32DVPW',912,3000,'Wipro Garnet 12W Square LED Panel Light, Neutral White (Pack of 4)','61sVXo0y6bL','It is a pack of four 12 W square recessed panels in 4000K neutral white for false ceilings, with a 125 x 125 mm cutout.'),
 az('B0GKYFMQ4X',1499,2999,'Kratos 65-Inch Selfie Stick Tripod Stand with Bluetooth Remote','71PghlAh2rL','It is a 65-inch selfie stick that opens into a reinforced four-leg tripod, with a 360-degree rotating head and a detachable Bluetooth remote, rated 4.5 out of 5.'),
 az('B0HG9N5Y8N',469,2999,'20W USB-C iPhone Charger with MFi-Certified USB-C to Lightning Cable','51BFwP7H6VL','It is a BIS-certified 20 W PD 3.0 wall adapter bundled with an MFi-certified USB-C to Lightning cable for iPhone 11 to 14, rated 4.0 out of 5 from about 850 ratings.'),
 az('B0GTW1KLBY',819,2999,'Tizum 7-in-1 USB-C Hub with 4K HDMI and 100W PD Charging','61MFb04LkuL','It is an aluminium USB-C multiport hub with 4K HDMI, 100 W pass-through charging, USB 3.0 and USB 2.0 ports and SD/TF card readers, for MacBooks and Type-C laptops.'),
 az('B0HG5N6834',575,2700,'Beardo Blue Curse and Mariner Perfume for Men (100 ml x 2)','716ecqcauoL','It is a two-bottle combo of Beardo Blue Curse and Mariner perfumes, 100 ml each, rated 4.1 out of 5.'),
 az('B0FPXHT9PR',899,2499,'VAS Collections 300 GSM Coral Flannel Blanket, Single (Grey)','81r-mSVlXZL','It is a single-bed 300 GSM ultra-soft coral flannel blanket in grey, rated 3.9 out of 5 from about 2,000 ratings.'),
 az('B0BGSGSPDB',428,789,'Serplex Universal Battery Checker for AA, AAA, 9V, C, D and Button Cells','61u6FTowz-L','It is a battery tester that checks AA, AAA, C, D, 9 V and button cells, rated 4.1 out of 5.'),
 az('B0DSHR7YSM',273,1000,'DAVSORB Moisture Absorber Sachets (Pack of 40 x 5 g)','61fEqKJzBJL','It is a pack of forty 5 g moisture-absorbing sachets (200 g in all) for wardrobes, shoe racks and storage boxes, useful against damp and mould in winter, rated 4.3 out of 5.'),
 az('B08P2YB2M1',2499,4299,'VEIKK VK640 6 x 4 inch Graphic Drawing Tablet with Battery-Free Pen','51gGCbXhimL','It is an entry-level pen tablet with 8192 levels of pressure and a battery-free stylus that works with Windows, macOS and Android, rated 4.5 out of 5.'),
 az('B0D7HCFBCD',249,1299,'Dog Care Combo: 5-in-1 Shampoo, Wound Healing Spray and Dog Powder','718LQlFtE7L','It is a pet-care combo of a 250 ml 5-in-1 dog shampoo, a 100 ml wound healing spray and an anti-itch dog powder.'),
 az('B0GKWT7DGP',1779,5885,'Freakway Pista Green Stoneware Dinner Plates with Gold Rim (Set of 4)','51iaAmD0p8L','It is a set of four round stoneware dinner plates in pista green with a gold rim, rated 4.2 out of 5.'),
 az('B0GKH1JVV7',126,1250,'Burnlab Silicone Swimming Cap for Kids (1-3 Years)','71wipPg5GKL','It is a stretch-fit silicone swim cap sized for toddlers aged 1 to 3.'),
 az('B0HBQ1QFML',616,1349,"Little's Premium Baby Diaper Pants, Medium (70 Count)",'61CCHcdlG0L','It is a pack of 70 medium pant-style diapers for babies of 7 to 12 kg, with a wetness indicator and leakage guard.'),
 az('B0HJCQJP81',599,1890,'Intex Brivo 1.8 L 1350W Stainless Steel Electric Kettle','61YK10Ek81L','It is a 1.8 litre, 1350 W stainless steel kettle with auto cut-off, overheat protection, a cool-touch handle and a 360-degree base.'),
 az('B0FBKD8335',243,599,'Portronics Keylink 4-in-1 Keychain Fast Charging Cable','51J2Iol4lIL','It is a 25 cm flat keychain cable with USB-C, Lightning and USB-A ends for charging and data on the go, rated 4.2 out of 5 from about 700 ratings.'),
 az('B0DPCBX9NY',779,2017,'Garden Vareli Traditional Print Pure Cotton Saree with Blouse Piece','81B7EURmCjL','It is a pure cotton saree with a traditional print and an unstitched blouse piece.'),
 az('B0CSCZR3XB',230,899,'Kuber Industries Cleaning Sponge Blocks for Car and Home (Pack of 2)','71UQYir2xAL','It is a pack of two large sponge blocks for washing cars, windows and floors, rated 4.2 out of 5.'),
 az('B0GMQDSHJ3',523,3999,'CareFoam Contour Cervical Memory Foam Pillow','71Mgyxek4ZL','It is a made-in-India 3-zone contour memory foam pillow for neck support, with a 2-year manufacturing warranty. It has only a handful of ratings so far.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1209j-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
