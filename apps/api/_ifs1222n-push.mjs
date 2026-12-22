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
az('B0HPFZK9YK',1099,1899,'Crompton Blendserve Classic Hand Blender with Detachable Steel Stem','41-yUvHb6cL','It is a one-button hand blender with food-grade stainless steel blades, a detachable steel stem, an anti-splash guard and a wall-mount bracket, for soups, shakes, chutneys and lassi. It has no ratings yet.'),
az('B0HTJDKS2P',349,1499,'VAS COLLECTIONS Polar Fleece Single Bed Blanket, Blue Check','71z8gDsUwBL','It is a lightweight (about 800 g) brushed polar fleece single-bed blanket for winter nights, sofa naps and travel. It is rated 4.2 out of 5 from over 9,700 ratings.'),
az('B0HF3W188K',3699,7999,'ZEBRONICS Heat Buster 2000 BLDC Bladeless Mist Desktop Fan','61XImjae45L','It is a rechargeable bladeless BLDC desk fan with an ultra-fine cooling mist, nine speeds, up to 3000 RPM and up to about 7 hours of battery backup. It is rated 4.0 out of 5 from 371 ratings.'),
az('B0GZHD6L4Q',599,1586,'MAANIFY Heavy-Duty Iron Wire Live-Catch Rat Trap Cage','41gWAmvVAOL','It is a reusable iron-wire cage trap that catches rats and mice alive with a locking door, for homes, shops and restaurants that want a no-poison option. It has no ratings yet.'),
az('B0H9XX135Q',999,4000,'Cookwell Nutri Blender with 2 Jars (Metallic Silver)','61mzTfuXdpL','It is a compact personal blender with two jars and one blade that handles smoothies, shakes, chutneys and dry grinding. It is rated 3.8 out of 5 from only 9 ratings.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1222n-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
