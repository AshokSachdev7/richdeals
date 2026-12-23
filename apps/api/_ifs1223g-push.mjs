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
az('B0DSJGXZ1K',379,999,'Amazon Basics Car Window Hammer and Seat Belt Cutter, Pack of 2','71SOrTL1nuL','It is a two-in-one emergency tool that breaks a side window and cuts a jammed seat belt, worth keeping within reach of the driver. It is rated 4.4 out of 5 from 83 ratings.'),
az('B0F5QCPYYB',3527,6250,'BOSCH TrueMixx 750W 3-Jar Mixer Grinder (Green)','711SoxmOz6L','It is a 750W mixer grinder from Bosch with three jars for wet grinding, dry masalas and chutneys. It is rated 4.0 out of 5 from about 850 ratings.'),
az('B0HDCMKJ9F',376,1499,'boAt 48W Dual-Port Fast Car Charger','71y3sGgAp3L','It is a compact 48W car charger that fast-charges a phone and a second device from the cigarette-lighter socket. It has no ratings yet.'),
az('B0FLXGNL3S',390,1999,'Cockatoo Kids Tennis Set with 2 ABS Rackets and 2 Soft Balls','81t3WdvrTnL','It is a lightweight kids tennis set with two ABS rackets and two soft balls for backyard and park play. It is rated 4.8 out of 5 from only 8 ratings.'),
az('B0FVSWLDFN',8169,20000,'FRONTECH 15.6 inch FHD IPS Portable Monitor with 10000 mAh Battery','71Ronfs932L','It is a 15.6 inch full-HD IPS portable second screen with a built-in 10000 mAh battery for laptops, phones and consoles on the go. Check the ports for your device. It is rated 4.0 out of 5 from 27 ratings.'),
az('B0DGT7BC8R',2525,4299,'Maharaja Whiteline 500W Mixer Grinder and Dry Iron Combo','61-wCsyZMsL','It is a combo pack of a 500W mixer grinder and a dry iron from Maharaja Whiteline, a budget pair for a new home. It is rated 3.9 out of 5 from 30 ratings.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1223g-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
