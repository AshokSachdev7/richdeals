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
const deals=[
az('B0HKSQFVRP',2756,5500,'Consistent 256 GB 2.5 inch SATA Internal SSD','51jtVibx3uL','It is a 256 GB 2.5 inch SATA SSD rated up to 550 MB/s read and 500 MB/s write, a cheap upgrade from a hard disk for an older laptop or desktop, with a 5-year warranty listed. It has no ratings yet.'),
az('B0GN9QLYHG',2929,8999,'playR T700 Carbon Friction Pickleball Paddle, 16 mm','61g69LrWXQL','It is a pickleball paddle with a T700 carbon fibre sand-blasted face and a 16 mm PP honeycomb core for control and a consistent sweet spot. It has no ratings yet, and the M.R.P. is high, so judge it on the selling price.'),
az('B0H6XW963N',80,349,'Baby Vision Real-Image Flash Cards, 36 Pages (12 to 36 Months)','81vpxkFEsgL','It is a set of 18 double-sided flash card sheets (36 pages) with real photographs to build early vocabulary for toddlers aged 12 to 36 months. It has no ratings yet.'),
az('B0H6S291H8',68,349,'Wooden Birds Knob Peg Puzzle for Toddlers','81bONiocssL','It is a Montessori-style wooden peg puzzle with bird-shaped pieces and easy-grip knobs that builds hand-eye coordination and bird-name recognition. It has no ratings yet.'),
az('B0CF4W4721',812,1999,'Lyrovo 160 PSI Floor Hand Pump with Gauge for Car, Bike and Cycle','71JDO5JrXGL','It is a T-handle floor pump with a pressure gauge, up to 160 PSI, and a foldable base for car, bike and bicycle tyres and balls. It is rated 4.1 out of 5 from 356 ratings.'),
az('B0C9CG7K78',430,849,'Vector X Adjustable Shock-Absorbing Trekking Poles','71voz6BdJ1L','They are collapsible, height-adjustable hiking and walking poles with shock absorption and contoured T-grips, useful for treks and for older walkers who need support. They are rated 3.7 out of 5 from 20 ratings.'),
az('B0HTYW6B55',99,499,'One94Store 30 LED Crystal Bottle Fairy String Lights, 3 m','71y0NSdF-AL','It is a 3 metre multicolour fairy light string with 30 LEDs in bottle-shaped crystal covers for Christmas and New Year decor. It is rated 4.0 out of 5 from 122 ratings.'),
az('B0GXVMRSY5',99,599,'Microfiber Anti-Skid Quick-Dry Bath Mat','81LZKsVp64L','It is a soft plush microfiber bath mat with an anti-skid back that soaks up water fast and is machine washable, for the bathroom, kitchen or bedroom door. It has no ratings yet.'),
az('B09BCJ4XPX',454,1799,'Rmax Plastic Cricket Kit for Tennis, Rubber and Wind Ball','71hcSEBLQFL','It is a plastic cricket set with a bat, three wickets, a ball and a carry bag for backyard and street cricket with soft balls. Check the bat size you pick. It is rated 3.8 out of 5 from 30 ratings.'),
az('B0BG933WCJ',139,499,'Quace 16 LED Multicolour Silicone Blossom Flower String Light','71DxzhwoeiL','It is a string of 16 multicolour micro LEDs inside silicone blossom flowers for indoor or outdoor festive decoration. It is rated 3.5 out of 5 from 20 ratings.'),
az('B0FD6TS7XM',639,1499,'DE JURE FITNESS Rubber Medicine Ball with Textured Grip','51Pboslf2lL','It is a rubber medicine ball with a textured grip for core, toss and strength workouts at home or the gym. Check the weight option you pick. It is rated 4.5 out of 5 from 12 ratings.'),
az('B0HS55HY99',119,399,'DesiDiya Christmas Snowball Tree Ornaments, Pack of 12','71747dyacWL','It is a pack of 12 snowball-style hanging ornaments for a winter-themed Christmas tree. It has no ratings yet.'),
az('B0GPD1PZJ3',378,1900,'Homesake Golden Deer LED Wall Lamp, Warm White','81uTpaGAwFL','It is a decorative indoor LED wall light with a polished gold deer-antler centrepiece and a warm white glow, for a living room or bedroom accent wall. It is rated 4.0 out of 5 from 280 ratings.'),
az('B0D1CN99WD',187,599,'Boldfit 3-Star 40+ Table Tennis Balls','714L7f4I34L','They are 40+ size 3-star table tennis balls for match play and training. Check the pack size on the product page. They are rated 4.2 out of 5 from 339 ratings.'),
az('B0G5ZJJXQF',132,349,'Nerf Super Soaker ZipFire Water Blaster (Blue)','71nzsFBYN9L','It is a small Nerf water blaster with a 97 ml tank and about a 20 foot range, handy as a Holi pichkari or for summer play. It is rated 3.6 out of 5 from 78 ratings.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1223a-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
