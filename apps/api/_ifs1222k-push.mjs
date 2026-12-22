import {PrismaClient} from '@prisma/client';const p=new PrismaClient();
const fmt=n=>n.toLocaleString('en-IN');const off=(a,b)=>Math.round((1-a/b)*100);
const guard=(s,ok)=>{for(const m of s.matchAll(/₹([\d,]+)/g)){const v=+m[1].replace(/,/g,'');if(!ok.includes(v))throw new Error('₹ guard '+v+' in '+s.slice(0,60))}};
const D='22 December 2026';const I='https://m.media-amazon.com/images/I/';
const slugify=s=>s.toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const mk=(store,pid,price,mrp,name,image,blurb,aff,where)=>{const o=off(price,mrp);return{slug:slugify(name).slice(0,80).replace(/-$/,'')+'-'+pid.toLowerCase(),title:`${name} at ₹${fmt(price)} (${o}% Off) – ${store}`,
 description:`${name} is selling for ₹${fmt(price)} on ${store}, down from an M.R.P. of ₹${fmt(mrp)}, ${o}% off (checked on ${where} on ${D}, in stock). ${blurb} Prices on ${store} change often, so confirm the final price on the product page before you pay.`,
 howTo:[`Tap the Get Deal button to open the product on ${where}.`,`Check the price shows ₹${fmt(price)}.`,'Add it to your cart and check out.'],
 image,store,price,mrp,discountPct:o,productId:pid,affiliateUrl:aff,status:'live'}};
const az=(a,p,m,n,img,b)=>mk('Amazon',a,p,m,n,I+img+'._SL1500_.jpg',b,`https://www.amazon.in/dp/${a}?tag=ashoksachdev-21`,'Amazon.in');
const deals=[
az('B0HLZWGF2H',499,1499,'KEYORA Motion Sensor Under-Cabinet LED Light, Rechargeable','61Zk2Ak5cQL','It is a wireless stick-on LED bar with a motion sensor, a rechargeable 400 mAh battery, three colour temperatures and stepless dimming, for wardrobes, kitchen cabinets and stairs. It is rated 4.7 out of 5 from only 16 ratings.'),
az('B0GG574RGH',3495,5999,'Pebble Qore 2 Smart Band with Heart Rate, SpO2, HRV and Temperature','81z7xqjm2JL','It is a fitness band that tracks heart rate, SpO2, HRV, skin temperature and sleep, with 5ATM water resistance and multiple sports modes. It is rated 3.7 out of 5 from over 900 ratings.'),
az('B0HTTTL4V1',4299,6999,'Crompton Ace Plus I Self-Priming Residential Water Pump','7135G6AIZvL','It is a single-phase self-priming regenerative pump with anti-jam winding for home water supply, overhead tank filling and garden use. The listing title says 1 HP while the spec bullets mention a 0.5 HP motor (6 to 31 m head), so confirm the rating you need on the product page. It has no ratings yet.'),
az('B091X2YRGL',238,475,'Spotzero by Milton 12 L Pedal Dustbin (Aqua Green)','71ObvG4n19S','It is a 12 litre pedal-operated dustbin with a lid that keeps smells in, for the kitchen, bathroom or bedroom. It is rated 4.3 out of 5 from over 400 ratings.'),
az('B0FKZ4VP2T',228,455,'MILTON Fancy 2.44 L Office Lunch Bag (Grey)','8172jdXJzEL','It is a 2.44 litre grey melange tiffin bag that fits a lunch box, snacks and a bottle, for office or college. It is rated 4.3 out of 5 from 55 ratings.'),
az('B0D9PJZX27',199,350,'3D Analog Joystick Replacement for PS5 DualSense Controller','71Z8ZFtTCqL','It is a set of replacement 3D thumbstick modules (listed as ALPS-made) that fix stick drift and dead zones on a PS5 DualSense controller. Fitting them needs opening the controller, and soldering on most units. It is rated 4.0 out of 5 from 65 ratings.'),
az('B084XGB3QK',599,1149,'Mahaware Alpha 600 ml Modular Kitchen Containers, Set of 6 (Blue)','81OwmvClJ-L','It is a set of six round 600 ml polypropylene containers with lids, for dals, spices and snacks in a modular kitchen. It is rated 4.1 out of 5 from 297 ratings.'),
az('B0FGK1VYK5',653,2356,'Legrand DX3 Triple-Pole D-Curve 1A AC MCB','51-UJ0Cj0OL','It is a Legrand DX3 three-pole miniature circuit breaker (D curve, 1 A, 10 kA, ISI marked to IS/IEC 60898-1) for panel installs. Have an electrician confirm the rating and curve for your circuit. It has no ratings yet.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1222k-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
