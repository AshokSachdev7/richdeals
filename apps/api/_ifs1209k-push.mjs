import {PrismaClient} from '@prisma/client';const p=new PrismaClient();
const fmt=n=>n.toLocaleString('en-IN');const off=(a,b)=>Math.round((1-a/b)*100);
const guard=(s,ok)=>{for(const m of s.matchAll(/₹([\d,]+)/g)){const v=+m[1].replace(/,/g,'');if(!ok.includes(v))throw new Error('₹ guard '+v+' in '+s.slice(0,60))}};
const D='9 December 2026';const I='https://m.media-amazon.com/images/I/';
const slugify=s=>s.toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const mk=(store,pid,price,mrp,name,image,blurb,aff,where)=>{const o=off(price,mrp);return{slug:slugify(name).slice(0,80).replace(/-$/,'')+'-'+pid.toLowerCase(),title:`${name} at ₹${fmt(price)} (${o}% Off) – ${store}`,
 description:`${name} is selling for ₹${fmt(price)} on ${store}, down from an M.R.P. of ₹${fmt(mrp)}, ${o}% off (checked on ${where} on ${D}, in stock). ${blurb} Prices on ${store} change often, so confirm the final price on the product page before you pay.`,
 howTo:[`Tap the Get Deal button to open the product on ${where}.`,`Check the price shows ₹${fmt(price)}.`,'Add it to your cart and check out.'],
 image,store,price,mrp,discountPct:o,productId:pid,affiliateUrl:aff,status:'live'}};
const az=(a,p,m,n,img,b)=>mk('Amazon',a,p,m,n,I+img+'._SL1500_.jpg',b,`https://www.amazon.in/dp/${a}?tag=ashoksachdev-21`,'Amazon.in');
const fk=(pid,path,price,mrp,name,image,blurb)=>mk('Flipkart',pid,price,mrp,name,image,blurb,`https://www.flipkart.com/${path}?pid=${pid}&affid=djhackraj`,'Flipkart');
const deals=[
 az('B0FLY44XTT',2128,3090,'Vinod Ferona Lightweight Cast Iron Grill Pan (1.2 L, 24 cm)','5119AX3254L','It is a 24 cm pre-treated cast iron grill pan from Vinod that the listing says needs no seasoning, with a steel handle, for gas stoves and metal spoons. It has only a couple of ratings, and stock was low when checked.'),
 az('B098XYCFPF',1381,3356,'Daymeet RGBIC LED TV Backlight for 65-85 inch TVs (16 m)','81S7cXT16TL','It is a 16-metre USB-powered RGBIC LED strip for the back of a 65 to 85-inch TV or monitor, with music sync and Bluetooth app control, rated 4.4 out of 5 from about 3,000 ratings.'),
 az('B09FTKVCNP',679,1199,'Kids Boxing Kit with Filled Punching Bag, Gloves and Headgear (Age 2-8)','71m5dLo7AYL','It is a starter boxing set for children aged 2 to 8, with a filled punching bag, a pair of gloves and headgear, rated 3.8 out of 5.'),
 az('B0GJM615CW',495,1999,'Night Repair Combo: Retinol Night Serum and Niacinamide Night Cream','511pfep5owL','It is a two-piece night skincare combo: a 30 ml retinol serum with hyaluronic acid and ceramides, and a 50 g night cream with niacinamide and peptides. It is a new listing with no ratings yet; patch-test retinol first.'),
 az('B0H7MPHGVT',103,500,'Kobo TPE Indoor Pickleball Balls, 26 Holes (Pack of 6)','71u7pxKpHpL','It is a pack of six 26-hole TPE indoor pickleballs for matches and practice. It is a new listing with no ratings yet.'),
 fk('BLBFGSYDCY7ZBNHZ','syska-12-w-basic-standard-b22-led-bulb/p/itm0a9959b966c00',284,1199,'Syska 12W B22 LED Bulb, White (Pack of 4)','https://rukmini1.flixcart.com/image/1500/1500/xif0q/bulb/t/e/c/-original-imagrzvgbgpnqqhd.jpeg?q=70','It is a pack of four 12 W B22 (bayonet) LED bulbs from Syska, rated 4.2 out of 5 from about 12,700 reviews.'),
 fk('APFHN6YQKSHXJAYR','motorola-airshield-150-cmh-covers-up-233-sq-ft-190-15-mins-680-55-mins-cadr-4-stage-filtration-removes-99-99-dust-allergens-smoke-virus-portable-room-air-purifier/p/itmcc1ab9653cdee',2999,9999,'MOTOROLA AirShield 150 CMH Portable Air Purifier (Up to 233 sq ft)','https://rukmini1.flixcart.com/image/1500/1500/xif0q/air-purifier/0/o/m/-original-imahpy4zredwqvp4.jpeg?q=70','It is a compact room air purifier with a 150 m³/h CADR and 4-stage filtration, for bedrooms up to about 233 sq ft, rated 4.4 out of 5. Useful in North India’s winter smog season.'),
 fk('WRSG4MJN6HGDBAAY','manvi-hand-tool-combo-12-inch-14-pipe-wrench-single-sided/p/itm1b2e0fb5e5808',264,1299,'manvi Pipe Wrench Combo, 12 inch and 14 inch','https://rukmini1.flixcart.com/image/1500/1500/xif0q/shopsy-wrench-set/g/t/h/hand-tool-combo-12-inch-14-inch-padmakshi-original-imah9mf3ny6y4ga3.jpeg?q=70','It is a pair of 12-inch and 14-inch pipe wrenches for plumbing and fittings around the house, rated 3.9 out of 5.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1209k-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
