import {PrismaClient} from '@prisma/client';const p=new PrismaClient();
const fmt=n=>n.toLocaleString('en-IN');const off=(a,b)=>Math.round((1-a/b)*100);
const guard=(s,ok)=>{for(const m of s.matchAll(/₹([\d,]+)/g)){const v=+m[1].replace(/,/g,'');if(!ok.includes(v))throw new Error('₹ guard '+v+' in '+s.slice(0,60))}};
const D='10 December 2026';const I='https://m.media-amazon.com/images/I/';
const slugify=s=>s.toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const mk=(store,pid,price,mrp,name,image,blurb,aff,where)=>{const o=off(price,mrp);return{slug:slugify(name).slice(0,80).replace(/-$/,'')+'-'+pid.toLowerCase(),title:`${name} at ₹${fmt(price)} (${o}% Off) – ${store}`,
 description:`${name} is selling for ₹${fmt(price)} on ${store}, down from an M.R.P. of ₹${fmt(mrp)}, ${o}% off (checked on ${where} on ${D}, in stock). ${blurb} Prices on ${store} change often, so confirm the final price on the product page before you pay.`,
 howTo:[`Tap the Get Deal button to open the product on ${where}.`,`Check the price shows ₹${fmt(price)}.`,'Add it to your cart and check out.'],
 image,store,price,mrp,discountPct:o,productId:pid,affiliateUrl:aff,status:'live'}};
const az=(a,p,m,n,img,b)=>mk('Amazon',a,p,m,n,I+img+'._SL1500_.jpg',b,`https://www.amazon.in/dp/${a}?tag=ashoksachdev-21`,'Amazon.in');
const deals=[
 az('B0GDQTDY8Q',799,1599,'Wall-Mounted Electric Convector Heater for Bathroom and Bedroom','61IFa0EklFL','It is a compact wall-mounted fan convector heater for a bathroom or small bedroom. It has only a few ratings (3.0 out of 5), so read the reviews and check the wattage against your socket before buying.'),
 az('B0GWQWB6N8',299,1299,'Robustt 8x8 inch Square Rainfall Overhead Shower Head','81rMDNudbEL','It is an 8 x 8-inch square chrome rainfall shower head with 81 anti-clog silicone nozzles and a 360-degree swivel, rated 4.2 out of 5.'),
 az('B0GF8JCMR9',191,1259,'Btag Adjustable Hand Gripper with Counter (up to 100 kg)','61V0-04NzsL','It is an adjustable grip strengthener with a rep counter and up to 100 kg resistance, for forearm, wrist and finger training. It is a new listing with no ratings yet.'),
 az('B0HCC9VW87',299,1100,'4-Layer Foldable Plastic Shoe Rack with Black Cover','61LeiGCvLRL','It is a four-tier plastic shoe rack with a dust cover that folds flat, for an entryway or bedroom, rated 4.1 out of 5.'),
 az('B0GZC73KHH',427,1389,'PremiumAV 3.5mm Gooseneck Desktop Microphone','51PxmDEGl8L','It is a plug-in 3.5 mm desktop mic on a flexible gooseneck for online classes, video calls and voice recording. It is a new listing with no ratings yet.'),
 az('B0CV4F3KLQ',89,999,'STRIFF 5-in-1 Laptop and Keyboard Cleaning Brush Kit','51G84HQlj6L','It is a pocket cleaning kit with a soft brush, a gap duster and a keycap puller for laptop keyboards and earphones, rated 4.1 out of 5 from about 760 ratings.'),
 az('B0HKW7PDYW',284,1999,'Hidden Travel Neck Wallet and Passport Holder','61yBqsWAlWL','It is a slim neck-strap travel pouch that sits under clothing to keep a passport, cards and cash out of sight, rated 4.4 out of 5.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1210a-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
