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
mk('Flipkart','IRNHMCW3XDT3AKZF',498,999,'Ekaa EI-77 1000W Dry Iron (Blue)','https://rukmini1.flixcart.com/image/1500/1500/xif0q/iron/6/u/s/ei-77-ekaa-original-imahmcvtmrcz5t2w.jpeg?q=70','It is a basic 1000W dry iron (no steam) in blue for everyday cotton and polyester clothes.','https://www.flipkart.com/ekaa-ei-77-1000-w-dry-iron/p/itmed9f1dd47d025?pid=IRNHMCW3XDT3AKZF&affid=djhackraj','Flipkart'),
mk('Flipkart','MIXHTQU9KA4HFMAZ',1279,2999,'Bluemix Smart 750W Juicer Mixer Grinder','https://rukmini1.flixcart.com/image/1500/1500/xif0q/mixer-grinder-juicer/w/c/w/jar-with-high-performance-motor-bluemix-original-imahtqu9wvzzbdmq.jpeg?q=70','It is a 750W juicer mixer grinder with multiple jars for chutneys, masalas, batter and juices. Check the jar count on the product page.','https://www.flipkart.com/bluemix-smart-750-w-juicer-mixer-grinder/p/itm7b0389695114d?pid=MIXHTQU9KA4HFMAZ&affid=djhackraj','Flipkart'),
mk('Flipkart','MIXH6ZVTQYX53UKS',1098,2990,'ACTIVA Easy Mix Nutri 500W 2-Jar Mixer Grinder','https://rukmini1.flixcart.com/image/1500/1500/xif0q/mixer-grinder-juicer/o/s/z/easy-mix-500-watt-nutri-activa-resized-original-imahkwng6vdmbvpc.jpeg?q=70','It is a compact 500W two-jar mixer grinder with a shock-proof ABS body for small families, smoothies and quick chutneys.','https://www.flipkart.com/activa-easy-mix-nutri-500-w-juicer-mixer-grinder/p/itm7d655c6cd196d?pid=MIXH6ZVTQYX53UKS&affid=djhackraj','Flipkart'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1222l-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
