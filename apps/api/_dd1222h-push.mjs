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
az('B0GQCF2TCZ',32999,43390,'Onida 55 inch 4K Ultra HD Smart LED Fire TV 55UFD','81UVYBE7GmL','It is a 55 inch (139 cm) 4K UHD smart TV with Fire TV built in, 60 Hz HDR, dual-band Wi-Fi, three HDMI ports and 20W Dolby Audio sound. It is rated 4.2 out of 5 from over 3,200 ratings. Amazon also lists bank-card and coupon offers on top, which are not counted in the price above.'),
az('B0CJR6CWW2',179,1999,'KOTTY Women Graphic Printed Cotton Blend T-Shirt','61p0X7oWoEL','It is a soft cotton-blend graphic tee for women for everyday wear, rated 4.0 out of 5 from over 1,100 ratings. The M.R.P. is high, so judge it on the selling price, and check that your size shows this price.'),
az('B0HPT6NV2T',2599,5999,'Portronics Apollo Plus Duo 40W Bluetooth Party Speaker with Wireless Karaoke Mic','713mhLEoGlL','It is a 40W Bluetooth party speaker with a wireless karaoke microphone, five voice-changer modes and RGB lighting effects for home parties. It is rated 4.5 out of 5 from only 4 ratings.'),
mk('Flipkart','BLBEG42MZ5VHJ7MA',139,300,'Crompton 9W B22 LED Bulb, Pack of 2 (White)','https://rukmini1.flixcart.com/image/1500/1500/xif0q/bulb/a/x/x/2-9w-led-pro-lamp-pack-of-2-crompton-original-imah7wy5yqwrbary.jpeg?q=70','It is a pack of two 9W white LED bulbs with a standard B22 bayonet base from Crompton, for everyday room lighting.','https://www.flipkart.com/crompton-9-w-basic-standard-b22-led-bulb/p/itmc1b4ed3254f33?pid=BLBEG42MZ5VHJ7MA&affid=djhackraj','Flipkart'),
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
