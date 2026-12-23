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
const myntra=(id,price,mrp,name,image,blurb)=>{const o=off(price,mrp);const slug=slugify(name).slice(0,80).replace(/-$/,"")+"-"+id;const clean=`https://www.myntra.com/${id}`;return{slug,title:`${name} at ₹${fmt(price)} (${o}% Off) – Myntra`,
 description:`${name} is ₹${fmt(price)} on Myntra against an M.R.P. of ₹${fmt(mrp)}, ${o}% off (checked on Myntra on ${D}, in stock). ${blurb} Sizes sell out unevenly on Myntra, so check your size is still listed at this price.`,
 howTo:['Tap the Get Deal button to open the product on Myntra.','Pick your size and check the price.','Add to bag and check out.'],
 image,store:'Myntra',price,mrp,discountPct:o,productId:String(id),affiliateUrl:`https://inr.deals/track?id=inr678975705&src=merchant-detail-backend&campaign=cps&url=${encodeURIComponent(clean)}`,status:'live'}};
const MY='https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/';
const deals=[
az('B0GZVHPMHK',12990,23500,'Nilkamal Willy Engineered Wood Double Bed Without Storage','61BStHz-pHL','It is a contemporary engineered-wood double bed with a dual-tone headboard that has open shelves for books and bedside essentials, and it carries a 3-year warranty. It is rated 3.6 out of 5 from 135 ratings. Amazon may list bank-card offers on top, which are not counted in the price above.'),
az('B0C81Y3Y5W',549,1640,'RR Signature Vento Air 100 mm Exhaust Fan with Bird Guard','51-b3HIHCIL','It is a compact 100 mm high-speed exhaust fan with a bird guard and anti-rust body for a bathroom or small kitchen window. It is rated 3.7 out of 5 from about 700 ratings.'),
mk('Flipkart','WAPHMUU69CMMKESV',5684,29990,'Aquaultra CANIX 9 L RO + UV + Alkaline + Minerals Water Purifier','https://rukmini1.flixcart.com/image/1500/1500/xif0q/water-purifier/e/t/h/canix-20x-impurity-removal-vs-local-purifiers-aquaultra-original-imahmuu6uuecfbsv.jpeg?q=70','It is a 9 litre RO plus UV water purifier with alkaline and mineral stages, for homes on borewell or tanker water. The listed M.R.P. is very high and it is a lesser-known brand, so compare it on the selling price and check installation and service cover first.','https://www.flipkart.com/aquaultra-canix-9-l-ro-uv-alkaline-minerals-water-purifier/p/itm9558801b6e152?pid=WAPHMUU69CMMKESV&affid=djhackraj','Flipkart'),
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
