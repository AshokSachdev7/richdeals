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
const myntra=(id,price,mrp,name,image,blurb)=>{const o=off(price,mrp);const slug=slugify(name).slice(0,80).replace(/-$/,"")+"-"+id;const clean=`https://www.myntra.com/${id}`;return{slug,title:`${name} at ₹${fmt(price)} (${o}% Off) – Myntra`,
 description:`${name} is ₹${fmt(price)} on Myntra against an M.R.P. of ₹${fmt(mrp)}, ${o}% off (checked on Myntra on ${D}, in stock). ${blurb} Sizes sell out unevenly on Myntra, so check your size is still listed at this price.`,
 howTo:['Tap the Get Deal button to open the product on Myntra.','Pick your size and check the price.','Add to bag and check out.'],
 image,store:'Myntra',price,mrp,discountPct:o,productId:String(id),affiliateUrl:`https://inr.deals/track?id=inr678975705&src=merchant-detail-backend&campaign=cps&url=${encodeURIComponent(clean)}`,status:'live'}};
const MY='https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/';
const deals=[
 az('B0F2484ZTS',1199,2750,'American Tourister Riley 15.6-inch Laptop Backpack','61h6WLWXdEL','It is a unisex American Tourister laptop backpack with a padded 15.6-inch laptop sleeve, two main compartments and two front pockets, rated 4.1 out of 5.'),
 az('B07W7D9NSB',236,675,'Vaseline Sun Protect SPF 30 PA+++ Body Lotion (400 ml)','51VUOVQHL5L','It is a 400 ml body lotion with SPF 30 PA+++ UVA and UVB protection, rated 4.3 out of 5 from about 15,000 ratings.'),
 az('B07QTBXDFV',1480,3895,"TIMEX Women's Analog Round Dial Water-Resistant Watch",'51lcxLcueOL','It is a water-resistant analog watch for women with a round dial from TIMEX, rated 4.3 out of 5 from about 340 ratings.'),
 myntra(45771261,477,1999,'JERKYN Men Colourblocked Hooded Sweatshirt',MY+'2026/AUGUST/31/60a2bc9554b94147a92f9a01b5d1a9e9.jpg','It is a colour-blocked hooded sweatshirt for men from JERKYN, a warm layer for winter.'),
];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
