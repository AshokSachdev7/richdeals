import {PrismaClient} from '@prisma/client';const p=new PrismaClient();
const fmt=n=>n.toLocaleString('en-IN');const off=(a,b)=>Math.round((1-a/b)*100);
const guard=(s,ok)=>{for(const m of s.matchAll(/₹([\d,]+)/g)){const v=+m[1].replace(/,/g,'');if(!ok.includes(v))throw new Error('₹ guard '+v+' in '+s.slice(0,60))}};
const D='23 December 2026';const I='https://m.media-amazon.com/images/I/';
const slugify=s=>s.toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const mk=(store,pid,price,mrp,name,image,blurb,aff,where)=>{const o=off(price,mrp);return{slug:slugify(name).slice(0,80).replace(/-$/,'')+'-'+pid.toLowerCase(),title:`${name} at ₹${fmt(price)} (${o}% Off) – ${store}`,
 description:`${name} is selling for ₹${fmt(price)} on ${store}, down from an M.R.P. of ₹${fmt(mrp)}, ${o}% off (checked on ${where} on ${D}, in stock). ${blurb} Prices on ${store} change often, so confirm the final price on the product page before you pay.`,
 howTo:[`Tap the Get Deal button to open the product on ${where}.`,`Check the price shows ₹${fmt(price)}.`,'Add it to your cart and check out.'],
 image,store,price,mrp,discountPct:o,productId:pid,affiliateUrl:aff,status:'live'}};
const az=(a,p,m,n,img,b)=>mk('Amazon',a,p,m,n,I+img+'._SL1500_.jpg',b,`https://www.amazon.in/dp/${a}?tag=ashoksachdev-21`,'Amazon.in');
const deals=[
az('B08PNY7NTP',149,799,'TIED RIBBONS Golden Christmas Tree Topper Star, 14.5 cm','71MfUsGO1aL','It is a single 14.5 x 14.5 cm golden star topper for a Christmas tree, an easy last-minute decoration. It is rated 3.9 out of 5 from over 500 ratings.'),
az('B0H2K47DQS',440,1999,'RGB LED Pocket Video Light with Clip, Bi-Colour 3200K to 6500K','61RRSiw7V0L','It is a clip-on pocket LED light with RGB modes and dimmable warm-to-cool white (3200K to 6500K) for video calls, reels and phone photography. It is rated 3.7 out of 5 from over 1,200 ratings.'),
az('B0F3W2SWXS',182,999,'Magnetic Sticks and Balls Building Blocks, 24 Pieces (3+ Years)','71Sm8QDsRWL','It is a STEM building set of 24 magnetic sticks with steel balls that kids connect into shapes, houses and 3D models, building fine motor and spatial skills. Small parts and magnets mean adult supervision. It is rated 3.5 out of 5 from 22 ratings.'),
az('B0BY8S5LQJ',459,1299,'Black Olive Insulated Chapati Casserole Hot Pot with Lid','41XZl7tgOQL','It is a double-walled casserole with an inner stainless steel bowl that keeps rotis and chapatis warm on the dining table for hours. It has no ratings yet.'),
az('B0DH8C24SS',799,2990,'boAt Stone 193 Pro 5W Bluetooth Speaker with 12 Hour Playtime','81-KM86VkjL','It is a compact 5W Bluetooth 5.3 speaker with boAt signature sound, up to 12 hours of playtime, TWS pairing and a built-in mic. It is rated 4.0 out of 5 from about 1,500 ratings.'),
az('B0C4HDNDGN',754,2499,'Portronics Muffs M2 Over-Ear Bluetooth Headphones, 40 Hour Playtime','51OpXOQc0PL','They are over-ear Bluetooth 5.3 headphones with 40 mm drivers, up to 40 hours of playtime and an AUX input for wired use. They are rated 4.0 out of 5 from over 2,000 ratings.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1223b-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
