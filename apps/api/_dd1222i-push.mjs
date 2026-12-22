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
const myntra=(id,price,mrp,name,image,blurb)=>{const o=off(price,mrp);const slug=slugify(name).slice(0,80).replace(/-$/,"")+"-"+id;const clean=`https://www.myntra.com/${id}`;return{slug,title:`${name} at ₹${fmt(price)} (${o}% Off) – Myntra`,
 description:`${name} is ₹${fmt(price)} on Myntra against an M.R.P. of ₹${fmt(mrp)}, ${o}% off (checked on Myntra on ${D}, in stock). ${blurb} Sizes sell out unevenly on Myntra, so check your size is still listed at this price.`,
 howTo:['Tap the Get Deal button to open the product on Myntra.','Pick your size and check the price.','Add to bag and check out.'],
 image,store:'Myntra',price,mrp,discountPct:o,productId:String(id),affiliateUrl:`https://inr.deals/track?id=inr678975705&src=merchant-detail-backend&campaign=cps&url=${encodeURIComponent(clean)}`,status:'live'}};
const MY='https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/';
const deals=[
az('B0FZ9T5JBR',1199,2999,'Noise Buds Play Truly Wireless Earbuds with 40H Playtime and Quad Mic ENC','51DY6H0GY2L','They are budget truly wireless earbuds with up to 40 hours of total playtime, quad-mic ENC for clearer calls and a low-latency mode for gaming. They are rated 3.9 out of 5 from nearly 11,000 ratings.'),
az('B09T3H12GV',1429,2499,'Dell KM3322W Wireless Keyboard and Mouse Combo','71bjej3ZelL','It is a 2.4 GHz wireless keyboard and mouse set with spill-resistant, anti-fade keys and up to 36 months of keyboard battery life, compatible with Windows, macOS, Linux, ChromeOS and Android. It is rated 4.1 out of 5 from over 16,000 ratings.'),
az('B0BCGB3XDW',899,1795,'LuvLap Sunny Ride-On Push Car for Kids with Music and Horn','71zbet+NEPL','It is a toddler ride-on push car with a backrest, safety guard, under-seat storage, music and a horn on the steering, designed for children up to about 15 to 20 kg. It is rated 4.1 out of 5 from over 11,000 ratings.'),
az('B0GNSCNW8D',3729,4999,'Ant Esports Crystal X6 Mini Micro-ATX Gaming Cabinet (Black)','81A8boJXmxL','It is a compact mid-tower PC case for Micro-ATX and Mini-ITX boards with dual tempered-glass panels, six pre-installed RGB fans and room for up to nine fans. It is rated 4.2 out of 5 from 62 ratings.'),
az('B0H9SB84R1',3997,8999,'Pigeon HEPA H13 Air Purifier for Rooms up to 235 sq ft','71rwkPmFnsL','It is a three-stage room air purifier with a pre-filter and HEPA H13 filter and a CADR of up to 152 m3/hr, sized for a bedroom of about 22 square metres during winter smog. It is rated 3.9 out of 5 from 75 ratings. Amazon also lists bank-card offers on top, which are not counted in the price above.'),
mk('Flipkart','ACCHNRYKBWFBGBHG',1299,3990,'boAt Stone 350 Plus 12W Bluetooth Speaker with TWS and Voice Assistant','https://rukmini1.flixcart.com/image/1500/1500/xif0q/speaker/w/o/k/-enriched-transparent-2-original-imahzmbwysczgzuy.png?q=70','It is a 12W portable Bluetooth 6.0 speaker with up to 8 hours of battery, TWS pairing for stereo, a built-in mic and voice-assistant support.','https://www.flipkart.com/boat-stone-350-plus-bluetooth-speaker/p/itm89688fae0fe9e?pid=ACCHNRYKBWFBGBHG&affid=djhackraj','Flipkart'),
myntra(33614617,999,2699,'Wildcraft Atlas Printed Medium Padded Backpack','https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/33614617/2025/4/16/c5506d93-1b08-416d-af1c-24ef130dd02b1744786362777-Wildcraft-Unisex-Backpack-with-Compression-Straps-5611744786-1.jpg','It is a medium unisex Wildcraft backpack with padded ergonomic shoulder straps and compression straps, for college, office or short trips.'),
];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
