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
az('B081XLCZ2N',698,1280,'Milton Fame 1000 Thermosteel Flask Bottle, 910 ml','51yIV7y99JL','It is a 910 ml double-walled Thermosteel vacuum bottle that keeps drinks hot or cold for up to 24 hours, for office, travel and school. It is rated 3.8 out of 5 from about 1,800 ratings.'),
az('B0FCCBLXQV',632,2099,'Toyzone Avengers Magic Swing Car Ride-On with Front Basket','714cpHOZZ5L','It is a kid-powered swing car ride-on with an Avengers theme and a front basket that moves by twisting the steering, for toddlers learning balance. It is rated 3.8 out of 5 from 172 ratings.'),
az('B0B6R631JB',400,1099,'FREDDO Foldable Car Trunk Organizer','71RZcg4deJL','It is a foldable boot organiser with compartments that stops groceries, tools and emergency kit from sliding around in the car trunk. It is rated 4.2 out of 5 from 273 ratings.'),
az('B0C171QHT1',598,1199,'WISHKEY Kids Picnic Backpack for Ages 2 to 5','61EOxk91TXL','It is a small water-resistant character backpack for toddlers aged 2 to 5, sized for picnics, playschool and day trips. It is rated 4.2 out of 5 from over 3,000 ratings.'),
az('B0CPT5YCGR',216,460,'MILTON Climb 1100 Stainless Steel Sipper Bottle, 1150 ml','51vMhELCcPL','It is a single-walled 1150 ml stainless steel sipper bottle for the gym, office or school. It is rated 4.0 out of 5 from over 5,600 ratings.'),
az('B09PH9D6QM',145,290,'MILTON Kool Glossy 600 Insulated Water Bottle, 570 ml','611lb9Gx8JL','It is a 570 ml insulated plastic water bottle with a glossy finish, a light pick for school bags. It is rated 3.6 out of 5 from 14 ratings.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1223f-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
