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
const myntra=(id,price,mrp,name,image,blurb)=>{const o=off(price,mrp);const slug=slugify(name).slice(0,80).replace(/-$/,"")+"-"+id;const clean=`https://www.myntra.com/${id}`;return{slug,title:`${name} at ₹${fmt(price)} (${o}% Off) – Myntra`,
 description:`${name} is ₹${fmt(price)} on Myntra against an M.R.P. of ₹${fmt(mrp)}, ${o}% off (checked on Myntra on ${D}, in stock). ${blurb} Sizes sell out unevenly on Myntra, so check your size is still listed at this price.`,
 howTo:['Tap the Get Deal button to open the product on Myntra.','Pick your size and check the price.','Add to bag and check out.'],
 image,store:'Myntra',price,mrp,discountPct:o,productId:String(id),affiliateUrl:`https://inr.deals/track?id=inr678975705&src=merchant-detail-backend&campaign=cps&url=${encodeURIComponent(clean)}`,status:'live'}};
const MY='https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/';
const fk=(pid,path,price,mrp,name,image,blurb)=>mk('Flipkart',pid,price,mrp,name,image,blurb,`https://www.flipkart.com/${path}?pid=${pid}&affid=djhackraj`,'Flipkart');
const deals=[
 az('B0F5HRXL1D',199,799,'Ant GM46 Wired Optical Gaming Mouse (2400 DPI, RGB)','61rvs7yoNtL','It is a wired gaming mouse with a 2400 DPI sensor, four buttons, multicolour backlighting and a 1.5 m cable, rated 3.8 out of 5.'),
 az('B0FDW1R3WG',19999,47999,'Acer 43 inch Ultra I Series 4K Ultra HD Smart Google TV','71+ygRl6pjL','It is a 108 cm (43-inch) 4K LED smart TV running Google TV (model AR43UDGGU2875BD). Check the bank and exchange offers on the page, which can lower the price further.'),
 az('B0HCNT1YGW',749,1799,'Zebronics CT71 7-in-1 USB Hub with 4K HDMI and 100W PD','61vYJcBreML','It is a 7-in-1 hub with both USB-A and Type-C plugs, 4K HDMI out, 100 W Type-C pass-through charging and 5 Gbps data ports, rated 4.1 out of 5 from about 700 ratings.'),
 az('B0HDHZNR83',499,1199,'Emboss Tree Window Curtains 5 Feet, Grey (Pack of 2)','81Htg1RCfcL','It is a pair of 5-foot grey window curtains with an embossed tree pattern, rated 4.3 out of 5.'),
 az('B0F4KY9VWC',1151,3475,'U.S. Polo Assn. Men Jeans','61IU26w--OL','It is a pair of men’s jeans from U.S. Polo Assn. The price can vary by size and colour, so check yours on the product page.'),
 az('B016C4ZFCU',250,725,'Energizer LED Torch with Bright Spotlight','61uCTfVXGpL','It is a battery-powered Energizer LED torch with a focused spotlight beam for home, power cuts and camping, rated 4.1 out of 5.'),
 fk('PWBHS3WMZSN2ANNS','parxen-20000-mah-22-5-w-power-bank/p/itme',899,3999,'PARXEN 20000mAh 22.5W Fast Charging Power Bank','https://rukmini1.flixcart.com/image/1500/1500/xif0q/power-bank/q/k/n/-original-imahtzhehpzbwhqf.jpeg?q=70','It is a 20000mAh power bank with 22.5 W fast charging, rated 4.1 out of 5. Bank offers on Flipkart can take a little more off.'),
 fk('SMWHJZU74BSQ2JHJ','fireboltt/p/itmc1aac53432fb7',999,14999,'Fire-Boltt Rise Force 1.85 inch Bluetooth Calling Smartwatch','https://rukmini1.flixcart.com/image/1500/1500/xif0q/smartwatch/v/e/h/-original-imahky642acnk8bq.jpeg?q=70','It is a 1.85-inch smartwatch with Bluetooth calling, a rotating crown and a hybrid nylon-fluoroelastomer strap, rated 4.0 out of 5 from about 23,000 reviews. The listed M.R.P. is far above what such watches usually sell for.'),
 myntra(23186578,1147,2295,'Nike Kids Brasilia Logo Printed Backpack',MY+'23186578/2023/5/15/a7c47875-8354-4aeb-bdd2-aa18458de3641684130600979NikeBrasiliaKidsBackpack18L1.jpg','It is a Nike Brasilia kids’ backpack with a printed logo, about 18 litres, sized for school. Stock was low when checked.'),
 myntra(24510382,358,3199,'Chemistry Women Straight Fit High-Rise Light Fade Cotton Jeans',MY+'24510382/2023/8/17/d8899d53-1361-4d05-9f03-710268417f931692245059933ChemistryWomenBlackFlaredHigh-RiseMildlyDistressedLightFadeJ5.jpg','It is a pair of high-rise straight-fit pure cotton jeans for women with a light fade. Only some sizes were in stock when checked.'),
 myntra(16700786,262,1049,'Van Heusen Micro Ditsy Cozy Comfort Long Sleeve Tee',MY+'16700786/2022/2/23/f767c588-5c4c-406a-931a-b473223d43521645596875675-Van-Heusen-Women-Lounge-Tshirts-4121645596875248-1.jpg','It is a soft long-sleeve lounge tee for women from Van Heusen with a small ditsy print.'),
 myntra(34680923,594,990,'MANGO MAN V-Neck Pure Cotton T-shirt',MY+'2025/AUGUST/6/QoxbyyvK_08f967d37165437dad2325b6daa0eb90.jpg','It is a plain V-neck pure cotton tee for men from MANGO MAN. Only some sizes were in stock when checked.'),
 myntra(29212272,383,1599,'4 Triple O Five O by Mufti Men Typography Printed Cotton T-shirt',MY+'29212272/2024/4/26/c15cd456-42a0-42fb-b37d-37c66bf12ad21714131910048MuftiMenTypographyPrintedPoloCollarAppliqueT-shirt1.jpg','It is a typography-print cotton tee for men from Mufti’s 4 Triple O Five O line. Only some sizes were in stock when checked.'),
 myntra(22281418,424,1699,'Van Heusen Proactive Elite Women High Stretch Sports Bra',MY+'22281418/2023/3/10/604ae03b-6d17-42a0-9c25-b8dad21837941678449844411VanHeusenBlueGreyFloralBraFullCoverage1.jpg','It is a high-stretch sports bra with removable pads from Van Heusen’s Proactive Elite range, for gym and running.'),
 myntra(41796656,538,1899,'VASTRADO Navy Geometric Maze Textured Kurta',MY+'2026/MAY/2/B5tsTwmd_5a4ac5659bcf4803a0c25bc0c812c800.jpg','It is a navy kurta with a textured geometric maze pattern from VASTRADO.'),
 myntra(39815995,511,1599,'Pepe Jeans Cotton Straight-Leg Lounge Pant',MY+'2026/FEBRUARY/3/M6TwUsnH_1e461e88950a40459d9be44839fb2982.jpg','It is a straight-leg cotton lounge pant from Pepe Jeans. Only some sizes were in stock when checked.'),
 myntra(35310768,152,499,'SNEAKARE Shoe Cleaning Kit with Brush (150 ml)',MY+'2025/JULY/1/0E1SO41u_d9f04d58988c4ccdaa320bd19d7baa02.jpg','It is a sneaker cleaning kit with a 150 ml cleaning solution and a shoe brush.'),
];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
