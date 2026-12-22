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
az('B0BTBTV4X3',4999,9995,'TIMEX Trend Men Analog Watch, Blue Dial with Blue Strap (TW2V37400)','517iMVyYzSL','It is a water-resistant analog watch for men from the Timex Trend line, with a round blue dial and a matching blue strap. It is rated 4.7 out of 5 from only 3 ratings.'),
az('B0D8QVNT9G',499,2000,'Basil Bento Binge 5-Compartment Leakproof Lunch Box, 1330 ml','81mYBgjPB2L','It is a 1330 ml BPA-free bento lunch box with five compartments and a silicone seal against leaks, made for school and office meals. It is rated 4.2 out of 5 from 170 ratings.'),
az('B0G6CZQ91Z',584,1949,'Lifelong 900 ml Stainless Steel Water Bottles, Pack of 3','61R11EYXN0L','It is a set of three 900 ml rust-free stainless steel bottles with leak-proof screw caps for school, office and the gym. It is rated 4.0 out of 5 from 66 ratings.'),
az('B0DGTJBMX4',540,1899,'KOI TiffinPro Lunch Box Set with Insulated Bag and 3 Steel Containers','71CNr8E5CfL','It is a tiffin set with three microwave-safe inner steel containers (290 ml, 450 ml and 600 ml), a small pickle box, a steel spoon and an insulated carry bag. It is rated 4.2 out of 5 from 81 ratings.'),
az('B0H7MFWLV1',387,999,'Chanak 54-Piece Wooden Tumbling Tower Stacking Game','815khmtSgQL','It is a 54-block coloured wooden tumble tower game in which players pull out a block and stack it on top without toppling the tower, for kids and family game nights. It is rated 4.0 out of 5 from 14 ratings.'),
az('B0H8ZQTH59',499,1999,'HomeWiz Borosilicate Glass Lunch Box Set of 3 (300, 550 and 800 ml)','71bmaoLw6dL','It is a set of three square borosilicate glass tiffins with four-side snap-lock lids that go from freezer to microwave to oven, so hot food is not stored in plastic. It is rated 4.4 out of 5 from 22 ratings.'),
az('B0HFK5SZNF',300,800,'BOSCO Small Hammer for Household Repair and Craft Work','51yspYtkLVL','It is a compact hand hammer for small household jobs such as fixing nails, light carpentry, furniture adjustment and craft projects. It has no ratings yet.'),
az('B0FPDM3TWG',117,513,'T9-2 360-Degree Rotating Foldable Desktop Phone and Tablet Stand','51DARNlxtfL','It is a foldable desk stand with a 360-degree rotating base for phones and small tablets, useful for video calls, recipes and watching videos. It has no ratings yet.'),
az('B0H7X8BRTS',143,521,'Tosaa Mukta Stainless Steel Wati Bowls 250 ml, Set of 6','61nTCg0ZQyL','It is a set of six 250 ml heavy-gauge stainless steel katori bowls with a mirror finish for dal, sabzi, curd and desserts. It has no ratings yet.'),
az('B07DRGP3RN',961,1865,'Larah by Borosil Opalware Dinner Set','51dbaDYdG6L','It is a bone-ash-free opalware dinner set from Larah by Borosil that is microwave and dishwasher safe and chip and stain resistant. Check the piece count on the product page. It is rated 4.2 out of 5 from 270 ratings.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1222i-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
