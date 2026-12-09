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
const fk=(pid,path,price,mrp,name,image,blurb)=>mk('Flipkart',pid,price,mrp,name,image,blurb,`https://www.flipkart.com/${path}?pid=${pid}&affid=djhackraj`,'Flipkart');
const deals=[
 az('B0BVFB9S14',291,799,'HSR High-Waist Tummy Control Shapewear Shorts for Women','71EsmQtCXIL','It is a high-waist, mid-thigh body-shaper short for tummy control, rated 3.6 out of 5. Pick your size on the product page; the price can vary by size.'),
 az('B096XX4JQT',999,3299,'Puma Unisex Shibui Cat Slides','513O0v2TAOL','It is a one-piece moulded Puma slide for home, pool and casual wear, rated 3.7 out of 5. The price can vary by size, and stock was low when checked.'),
 az('B0HGRF46RD',799,2999,'Bouncefit H9 2.01-inch Bluetooth Calling Smartwatch','610MP702fhL','It is a budget smartwatch with a 2.01-inch touch screen, Bluetooth calling, a rotating crown, workout modes and wireless charging. It has only a handful of ratings so far.'),
 az('B0G3XL2GT1',364,1225,'Beardo Glow Kit for Men: Face Wash, Serum and Face Cream','71208Vn478L','It is a three-step men’s skincare kit with a face wash, a serum and a face cream built around kojic acid, vitamin C, glutathione, hyaluronic acid and niacinamide. It has very few ratings so far.'),
 az('B0GVJ9XRK7',1999,5999,'CADLEC HeatCraft 2200W Infrared Cooktop with Grill Rack','614Wj1ACnNL','It is a 2200 W infrared hot plate with a crystal glass top, touch controls and a digital display that works with any cookware, plus a grill rack for barbecue, rated 4.0 out of 5.'),
 az('B09NQ554N2',216,999,'Whitedot Colour Changeover Helmet Cover, Small (Red)','51jRZbzAJbL','It is a stretch fabric cover that slips over a bike helmet to change its colour, in size small, rated 3.9 out of 5.'),
 fk('ACCHEZG3QVCCD9X7','number-navo-buds-z1-earbuds-72h-battery-dual-pairing-4-mic-enc-hi-bass-35ms-gaming-bluetooth/p/itmc2d4880bf4588',699,3999,'Number Navo Buds Z1 TWS Earbuds with 72H Battery and 4-Mic ENC','https://rukmini1.flixcart.com/image/1500/1500/xif0q/headphone/q/o/s/-original-imahhh7gkczvjgjg.jpeg?q=70','It is a budget TWS pair with up to 72 hours of total battery, dual-device pairing, 4-mic ENC for calls and a 35 ms gaming mode, rated 3.9 out of 5.'),
 fk('ROHHHSHRAEHBH8F5','singer-maxiwarm-qh-halogen-room-heater/p/itm30f540b40e12c',1402,2990,'SINGER Maxiwarm QH Halogen Room Heater','https://rukmini1.flixcart.com/image/1500/1500/xif0q/room-heater/c/b/n/maxiwarm-qh-singer-800-resized-original-imahgvnfyy45qce7.jpeg?q=70','It is a halogen room heater from SINGER for quick spot heating in a small room or beside a bed this winter. It has very few ratings so far.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1209l-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
