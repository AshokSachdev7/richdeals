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
az('B0HS4Z9BGK',159,499,'DesiDiya Mixed Christmas Tree Hanging Ornaments, Pack of 12','81lPuxNvzXL','It is a pack of 12 mixed hanging ornaments for decorating a Christmas tree, wall or festive corner, and it pairs well with fairy lights and baubles. It has no ratings yet.'),
az('B01LZIL24Z',338,1249,'Decoholic Baby Pink Room-Darkening Door Curtains 8 ft, Set of 2','81FKMIZOIPL','It is a set of two solid baby-pink faux-polyester eyelet curtain panels for an 8 ft door that filter out about 60 to 65% of sunlight while keeping full privacy. It is rated 4.1 out of 5 from over 1,800 ratings.'),
az('B0DGGSXJHN',289,1421,'Cutting Edge Essentials 2X Series 4.5 L Airtight Modular Container (Black)','61rOPvvp35L','It is a single 4.5 litre BPA-free airtight container with a modular, stackable design for atta, rice, cereals or meal-prep storage. It is rated 4.6 out of 5 from 55 ratings.'),
az('B09HHQJMYW',166,395,'The Pets Company Cat Tumbler Toy and Treat Dispenser with Feather','516J-552mZL','It is an interactive wobble toy for indoor cats and kittens that dispenses treats as it rocks and has a feather on top to trigger chasing. It is rated 3.7 out of 5 from 23 ratings.'),
az('B09B29PD84',290,695,'Cutting Edge Woven Plastic Mini Storage Baskets, Set of 4 (White)','61ekYXWis8L','It is a set of four small woven-finish plastic baskets for sorting fruit and vegetables in the fridge, kitchen shelves, or desk and bathroom items. It is rated 3.9 out of 5 from 705 ratings.'),
az('B0DHZBTM3R',149,699,'Sounce 4-Port USB 3.0 Aluminium Hub for PC and Laptop','51KbM82vfRL','It is a four-port USB 3.0 hub with up to 5 Gbps transfer, a built-in extension cable and surge protection, for adding USB-A ports to a laptop or desktop. It is rated 4.0 out of 5 from over 1,700 ratings.'),
mk('Flipkart','PRCGKCB5WZ6GKMTS',1078,3000,'Classic Essentials Prochef ISI 5 L Inner Lid Induction Pressure Cooker','https://rukmini1.flixcart.com/image/1500/1500/xif0q/pressure-cooker/e/d/l/yes-1-prochef-stainless-steel-pressure-cooker-classic-essentials-original-imahu8jyyvkunxug.jpeg?q=70','It is an ISI-certified 5 litre stainless steel inner-lid pressure cooker with an induction-compatible base, a family size for dal, rice and curries.','https://www.flipkart.com/classic-essentials-prochef-isi-certified-inner-lid-5-l-induction-bottom-pressure-cooker/p/itm922654e90f7ac?pid=PRCGKCB5WZ6GKMTS&affid=djhackraj','Flipkart'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1222g-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
