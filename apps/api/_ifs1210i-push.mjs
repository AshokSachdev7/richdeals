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
 az('B07KHP4VMP',529,2299,"Lavie Women's Archer Textured Dome Sling Bag",'713DYR7h2JL','It is a compact textured dome sling bag from Lavie with an adjustable strap, rated 4.2 out of 5.'),
 az('B0D7PVSRXN',720,1399,'Hot Wheels Truck Hauler with Track and 1:64 Scale Toy Car','71aRxRGP-BL','It is a Hot Wheels hauler truck that doubles as track and storage, with a 1:64 scale car included, rated 4.6 out of 5 — a ready Christmas gift pick.'),
 az('B0CW9C3W9F',498,2499,'HORNBULL Steve RFID-Blocking Leather Card Wallet for Men','81ZdUSMjlHL','It is a slim vertical leather card wallet with RFID-blocking lining for contactless cards, rated 4.1 out of 5 from about 2,500 ratings.'),
 az('B0HLW6G5Z8',799,2999,'Zebronics NS2800 Adjustable Laptop Stand (up to 15.6 inch, 5 kg)','61V3OVYkKzL','It is an adjustable laptop riser for laptops up to 15.6 inches and 5 kg, rated 4.0 out of 5.'),
 az('B0FF9YLVGD',419,4250,'Earwaves S05 ANC True Wireless Earbuds','611qlTKihRL','It is a budget TWS pair with active noise cancellation. It is a new listing with no ratings yet, and stock was low when checked.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1210i-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
