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
az('B0HB4HQV8G',599,1999,'Pardini Slim Protective Case for Nintendo Switch OLED and Switch Lite','81tHffDXoEL','It is a slim hard carry case with a soft felt lining and a built-in play stand, and it fits the Switch OLED, the standard Switch and the Switch Lite. It has no ratings yet.'),
az('B0HBK1HLD2',1182,3999,'Tenda Power Sure 12V Mini UPS for Wi-Fi Router, 7800 mAh','61fcOzx4ISL','It is a plug-and-play 12V 2A mini UPS that keeps a Wi-Fi router, ONT or fibre box, set-top box or CCTV camera running for up to about 8 hours during a power cut, with LED status indicators. It is rated 4.0 out of 5 from only 7 ratings.'),
az('B0HG9H6T3N',349,2999,'KARWAN 65W Dual-Port Fast Charger with USB-A QC and Type-C PD','51rZiT5gcoL','It is a dual-port wall charger with a 45W USB-A Quick Charge port and a 20W USB-C PD port for phones from Redmi, OnePlus, Oppo, Vivo and iPhone. It is a lesser-known brand with no ratings yet, and the M.R.P. is high, so judge it on the selling price.'),
az('B0FS7R6C5M',399,1199,'Lavish Wood Eau de Parfum 100 ml, Unisex','71abdxqb56L','It is a unisex fruity, floral and woody eau de parfum with a pineapple and bergamot opening, listed as lasting 8 to 10 hours. It is rated 3.9 out of 5 from only 4 ratings.'),
az('B0H9XND9N3',1999,3649,'MILTON ELIO Plus 1300W Induction Cooktop with 6 Indian Presets','81MEslbrgfL','It is a 1300W ceramic-top induction cooktop with six preset Indian cooking modes, a timer, soft-touch buttons and 5.5 kV surge protection. It is rated 4.4 out of 5 from 25 ratings.'),
az('B0HLWBGM9K',199,500,'LEDURE 6W Round Concealed LED Ceiling Downlight, Pack of 2 (Cool White)','71fyv4ujrFL','It is a pack of two 6W cool-white polycarbonate sky downlights for concealed boxes or false ceilings. It has no ratings yet.'),
az('B0H4RDZJ7X',179,550,'MAGIK Grande 12W LED Bulb, Cool White 6500K, B22 Base','61JmQCoxrJL','It is a 12W cool-white (6500K) LED bulb with a standard B22 bayonet base, for reading areas, kitchens and work desks. It is rated 4.4 out of 5 from 35 ratings.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1222h-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
