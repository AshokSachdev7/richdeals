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
mk('Flipkart','ACCHNVN7XECZV5WU',1269,3999,'PHILIPS TAH4050 Bluetooth and Wired On-Ear Headphones (Green)','https://rukmini1.flixcart.com/image/1500/1500/xif0q/headphone/e/8/2/-enriched-transparent-2-original-imahzegqzbngszpt.png?q=70','It is a Philips on-ear headset that works over Bluetooth or with a wired cable, in a green finish, for calls, music and travel.','https://www.flipkart.com/philips-tah4050-gr-bluetooth-wired/p/itmbf47de5aa253f?pid=ACCHNVN7XECZV5WU&affid=djhackraj','Flipkart'),
mk('Flipkart','FANHHF8EGQTTBX2U',3092,6999,'Polycab Wizzy Neo LED 2.0 1200 mm BLDC Ceiling Fan with Remote','https://rukmini1.flixcart.com/image/1500/1500/xif0q/fan/g/6/r/fcbldces117m-basic-60-0-1-bldc-ceiling-fan-1200-0-polycab-original-imahhf8ebmyrxpq5.jpeg?q=70','It is a 1200 mm energy-saving BLDC ceiling fan with a 100% copper motor, LED indicator, remote control and a 3-year warranty.','https://www.flipkart.com/polycab-wizzy-neo-led-2-0-bldc-ceiling-fan/p/itmfc9b9927904d2?pid=FANHHF8EGQTTBX2U&affid=djhackraj','Flipkart'),
mk('Flipkart','SLBHRDAH53B2AUCS',394,2499,'WROGN Maroon and Blue Sling Bag for Men','https://rukmini1.flixcart.com/image/1500/1500/xif0q/sling-bag/i/n/b/stylish-sling-bag-for-men-1-7-5-colouur-1641-sling-bag-wrogn-9-5-original-imahrdagbnzrdsas.jpeg?q=70','It is a compact crossbody sling bag for men in maroon and blue, for a phone, wallet and daily carry. The M.R.P. is high, so judge it on the selling price.','https://www.flipkart.com/wrogn-maroon-sling-bag-stylish-men/p/itmecaedfcb2c19e?pid=SLBHRDAH53B2AUCS&affid=djhackraj','Flipkart'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1222j-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
