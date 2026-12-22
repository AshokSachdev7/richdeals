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
mk('Flipkart','WLKHF4YQQAB8R2WP',898,3599,'Toyzoy Musical Activity Baby Walker (Pink)','https://rukmini1.flixcart.com/image/1500/1500/xif0q/walker/y/m/h/56-activity-baby-push-walker-with-toys-light-music-for-kids-boys-original-imahttu54kcxzbvb.jpeg?q=70','It is a push-along activity walker with a toy panel that plays lights and music, made for babies who are learning to stand and take first steps. Always use it under supervision.','https://www.flipkart.com/toyzoy-musical-activity-walker/p/itm4476bb83744bb?pid=WLKHF4YQQAB8R2WP&affid=djhackraj','Flipkart'),
mk('Flipkart','WLKHJ2CREFG2AUVW',898,3999,'CREW4 Musical 2-in-1 Baby Walker with Parent Rod (Blue)','https://rukmini1.flixcart.com/image/1500/1500/xif0q/walker/5/f/y/44-smart-musical-activity-toddler-baby-walker-with-comfy-3-in-1-original-imahjf5fpdqbntqn.jpeg?q=70','It is a musical sit-in walker that converts for push use, with a parent handle rod so an adult can steer while the baby rides. Always use it under supervision.','https://www.flipkart.com/crew4-musical-2-in-1-walker/p/itm9b66b0162351b?pid=WLKHJ2CREFG2AUVW&affid=djhackraj','Flipkart'),
mk('Flipkart','WLKH2GH4VBZREJ9E',1178,1990,'mama luv mee Musical Activity Push Walker (Blue)','https://rukmini1.flixcart.com/image/1500/1500/xif0q/walker/g/5/2/24-baby-learning-push-walker-foldable-recreational-toy-bar-16-5-original-imahkg2fqx4wtzfg.jpeg?q=70','It is a foldable learning push walker with a toy bar, for babies who can pull themselves up and are starting to walk. Always use it under supervision.','https://www.flipkart.com/mama-luv-mee-musical-activity-walker/p/itm0605262efe012?pid=WLKH2GH4VBZREJ9E&affid=djhackraj','Flipkart'),
mk('Flipkart','WLKHHGZ4ZQM42ETZ',998,4499,'StarAndDaisy Intelli Activity Walker (Black and Orange)','https://rukmini1.flixcart.com/image/1500/1500/xif0q/walker/i/h/4/60-0-intelli-walker-without-toy-tray-60-0-4-0-15-0-intelli-original-imahhgz4esbfb6hv.jpeg?q=70','It is a sit-in baby walker in black and orange, listed without the toy tray. Always use it under supervision.','https://www.flipkart.com/staranddaisy-activity-walker/p/itmd05a3d417d5d0?pid=WLKHHGZ4ZQM42ETZ&affid=djhackraj','Flipkart'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1222b-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
