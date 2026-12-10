import {PrismaClient} from '@prisma/client';const p=new PrismaClient();
const fmt=n=>n.toLocaleString('en-IN');const off=(a,b)=>Math.round((1-a/b)*100);
const guard=(s,ok)=>{for(const m of s.matchAll(/₹([\d,]+)/g)){const v=+m[1].replace(/,/g,'');if(!ok.includes(v))throw new Error('₹ guard '+v+' in '+s.slice(0,60))}};
const D='10 December 2026';const I='https://m.media-amazon.com/images/I/';
const slugify=s=>s.toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const mk=(store,pid,price,mrp,name,image,blurb,aff,where)=>{const o=off(price,mrp);return{slug:slugify(name).slice(0,80).replace(/-$/,'')+'-'+pid.toLowerCase(),title:`${name} at ₹${fmt(price)} (${o}% Off) – ${store}`,
 description:`${name} is selling for ₹${fmt(price)} on ${store}, down from an M.R.P. of ₹${fmt(mrp)}, ${o}% off (checked on ${where} on ${D}, in stock). ${blurb} Prices on ${store} change often, so confirm the final price on the product page before you pay.`,
 howTo:[`Tap the Get Deal button to open the product on ${where}.`,`Check the price shows ₹${fmt(price)}.`,'Add it to your cart and check out.'],
 image,store,price,mrp,discountPct:o,productId:pid,affiliateUrl:aff,status:'live'}};
const az=(a,p,m,n,img,b)=>mk('Amazon',a,p,m,n,I+img+'._SL1500_.jpg',b,`https://www.amazon.in/dp/${a}?tag=ashoksachdev-21`,'Amazon.in');
const deals=[
 az('B0G52VLQ6R',599,949,'SLOVIC 25 L Laptop Bag for Men with Padded Shoulder Strap','61I6XDjFBsL','It is a 25-litre office laptop bag with a padded laptop compartment and shoulder strap, rated 3.8 out of 5.'),
 az('B0FR5BCMSL',1199,8499,'6-in-1 Indoor Air Quality Monitor (TVOC, HCHO, CO2, PM2.5)','71Cf8ix3wxL','It is a home air-quality meter that shows TVOC, formaldehyde (HCHO), CO2 and particulate readings, useful during North India’s smog season, rated 3.6 out of 5.'),
 az('B09RDYN1BJ',49,599,'LIRAMARK 22 mm Quick-Release Silicone Watch Strap','41t3PaTtTtL','It is a soft 22 mm quick-release silicone strap that fits most smartwatches and analog watches with 22 mm lugs, rated 3.6 out of 5. Stock was low when checked.'),
 az('B0HCLKBLXD',149,399,'Resistance Loop Bands for Exercise and Strength Training (Set of 5)','51gSlsdxQiL','It is a set of five graded-resistance loop bands for home workouts, physio stretches and glute training. It is a new listing with no ratings yet.'),
 az('B0HK3QYNTK',299,1999,'Goyal’s Table Tennis Rebound Trainer Set with 2 Rackets and 2 Balls','61vS9kKWvhL','It is a self-practice table tennis kit with a spring-mounted rebound ball, two rackets and two balls, for kids and adults. It is a new listing with no ratings yet.'),
 az('B08THFZRYT',229,1499,'Aluminium Ventilated Laptop Stand (Removable)','510Ixr-zPbL','It is a lightweight aluminium laptop riser with a ventilated base that lifts the screen closer to eye level, rated 3.8 out of 5.'),
 az('B0FM85ZF8C',734,1149,'Kuber Industries Stainless Steel Bathroom Wall Shelf (Pack of 3)','71tG0NrgFGL','It is a set of three wall-mounted stainless steel shelves for a bathroom or kitchen, rated 4.5 out of 5 from a few ratings.'),
 az('B0DJLMQ1C6',246,600,'BoroPlus Soft Intense Moisturising Cream for Very Dry Skin','51E8zgY7tXL','It is a rich moisturising cream for dry to very dry skin in winter, rated 4.2 out of 5.'),
 az('B0FJG9P2N5',102,899,'Just Herbs Luxe Dream Muse Mousse Liquid Lipstick (Velvet Matte)','51YbmOObIeL','It is a velvet-matte mousse liquid lipstick from Just Herbs, rated 3.4 out of 5.'),
 az('B07C427R54',469,1700,'Amazon Basics Fade-Resistant Cotton Hand Towels, Grey (Pack of 6)','91UOUR6y1IL','It is a pack of six fade-resistant cotton hand towels in grey, rated 4.4 out of 5 from about 8,800 ratings.'),
 az('B0DY78Q2YN',9999,22999,'MagicRaven 15.6-inch 1080p Portable Touchscreen Monitor','811ycmK9sOL','It is a 15.6-inch full-HD 60 Hz portable touchscreen monitor for a laptop, phone or console as a second screen, rated 3.6 out of 5.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1210g-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
