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
const myntra=(id,price,mrp,name,image,blurb)=>{const o=off(price,mrp);const slug=slugify(name).slice(0,80).replace(/-$/,"")+"-"+id;const clean=`https://www.myntra.com/${id}`;return{slug,title:`${name} at ₹${fmt(price)} (${o}% Off) – Myntra`,
 description:`${name} is ₹${fmt(price)} on Myntra against an M.R.P. of ₹${fmt(mrp)}, ${o}% off (checked on Myntra on ${D}, in stock). ${blurb} Sizes sell out unevenly on Myntra, so check your size is still listed at this price.`,
 howTo:['Tap the Get Deal button to open the product on Myntra.','Pick your size and check the price.','Add to bag and check out.'],
 image,store:'Myntra',price,mrp,discountPct:o,productId:String(id),affiliateUrl:`https://inr.deals/track?id=inr678975705&src=merchant-detail-backend&campaign=cps&url=${encodeURIComponent(clean)}`,status:'live'}};
const MY='https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/';
const deals=[
mk('Flipkart','APFHQFBHVAYMBGZG',6999,11999,'Mijia by Xiaomi Air Purifier 4 Compact (230 m3/hr CADR)','https://rukminim2.flixcart.com/image/1500/1500/xif0q/air-purifier/3/q/z/-original-imahqzmracxmudqz.jpeg','It is a compact HEPA room air purifier with a 230 m3/hr CADR, sized for a bedroom or small home office, which suits peak winter-smog months. Flipkart also lists extra bank-card and EMI offers on top, which are not counted in the price above.','https://www.flipkart.com/mijia-xiaomi-air-purifier-4-compact/p/itm0?pid=APFHQFBHVAYMBGZG&affid=djhackraj','Flipkart'),
mk('Flipkart','APFH3YFGGW7HRGWF',7999,9995,'PHILIPS AC0920/60 Portable Air Purifier for Rooms up to 690 sq ft','https://rukminim2.flixcart.com/image/1500/1500/xif0q/air-purifier/d/n/e/-original-imahpyfgrctxryzq.jpeg','It is a Philips HEPA air purifier listed for small rooms up to about 30 square metres (690 sq ft), suited to a bedroom during the winter pollution season. Flipkart shows extra bank-card and EMI offers on top, which are not counted in the price above.','https://www.flipkart.com/philips-ac0920-60-air-purifier/p/itm0?pid=APFH3YFGGW7HRGWF&affid=djhackraj','Flipkart'),
mk('Flipkart','APFHQFBHGKQ5XRNC',18999,24999,'Mijia by Xiaomi Air Purifier 6 (443 m3/hr CADR, up to 900 sq ft)','https://rukminim2.flixcart.com/image/1500/1500/xif0q/air-purifier/h/a/s/-original-imahqtzfprhk6e4w.jpeg','It is a larger HEPA air purifier with a 443 m3/hr CADR and a 5-stage filter, covering up to about 900 sq ft, with an AQI monitor showing PM levels and real-time filter usage. Flipkart shows an extra coupon and bank offers on top, which are not counted in the price above.','https://www.flipkart.com/mijia-xiaomi-air-purifier-6/p/itm0?pid=APFHQFBHGKQ5XRNC&affid=djhackraj','Flipkart'),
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
