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
az('B0DK1FMM8Y',299,2999,'Story@Home 240TC Satin Floral King Size Bedsheet with 2 Pillow Covers','81dZOPLikZL','It is a 270 x 270 cm king-size bedsheet in a microfiber, glazed cotton and satin blend with a floral Boho print, and it comes with two matching 46 x 69 cm pillow covers. It is rated 3.5 out of 5 from only 15 ratings.'),
az('B0DK1DFVHD',320,2999,'Story@Home 240TC Satin Finish Aztec King Size Bedsheet with 2 Pillow Covers','91MzGTrX57L','It is a 270 x 270 cm king-size double bedsheet in a satin-finish microfiber blend with an Aztec/Bohemian print, plus two matching pillow covers. It is rated 3.5 out of 5 from only 11 ratings.'),
az('B0DT19PXQ4',360,999,'tu casa Black Metal Table Lamp with Palm Print Satin Shade','81Suj27xYHL','It is a compact 7 x 7 x 9 inch bedside lamp with a black iron base and a palm-print satin shade, sized for a nightstand, study table or side table. It has no ratings yet.'),
az('B0DS7ZX91K',939,5000,'65W USB-C Laptop Charger for Lenovo ThinkPad and IdeaPad','41AMjCZLFvL','It is a third-party 65W USB-C power adapter (5V to 20V output) listed as compatible with Lenovo ThinkPad T-series, E-series and X1 Carbon models plus some IdeaPad and Yoga machines. It is not an original Lenovo charger, so check your model in the compatibility list first. It is rated 3.7 out of 5 from only 7 ratings.'),
az('B0H3KKZ76P',1110,2999,'Reebok Men RMSORA6532 Sneakers','51fDoEKAxtL','It is a pair of Reebok casual sneakers for men. Size availability varies, so pick your size on the product page before checking the price. It has no ratings yet.'),
az('B0HHJR4H18',149,499,'ADD2CART Latex Mini Loop Resistance Bands, Set of 5','619vMf-4WDL','It is a set of five latex mini loop bands in graded resistance levels from extra light to extra heavy, for glute, hip and leg toning at home or the gym. It has no ratings yet.'),
az('B09C8MY6PH',669,1499,'Centrino Men Slip-On Moccasin Formal Shoes','713F1KTpXWL','It is a slip-on moccasin formal shoe for men, suited to office and business-casual wear. It is rated 3.7 out of 5 from over 2,100 ratings. Pick your size first, since the price can differ by size.'),
az('B0FWCLJFKT',224,699,'Stainless Steel 2-Tier Kitchen Dish Rack Corner Shelf','51g0kOAH4sL','It is a two-shelf powder-coated metal countertop rack for plates and dishes that also works as a corner shelf inside kitchen cabinets. It is rated 3.5 out of 5 from only 4 ratings.'),
az('B09VSGBNGS',157,499,'Thermomate Pen-Type Digital TDS Meter for Water Testing','41ssEJJ5LuL','It is a pre-calibrated pen-style TDS tester with an LCD that reads 0 to 990 ppm at about plus or minus 2% accuracy, handy for checking RO and drinking water quality. It is rated 3.8 out of 5 from 59 ratings.'),
az('B0GVNSM46L',99,999,'indi weaves Girls Cotton Capri Leggings with Elastic Waist','51qjVnykP1L','It is a soft, stretchable cotton capri for girls with an elastic waist for everyday and play wear. Price can vary by size and colour. It has no ratings yet.'),
az('B07BK13YRR',1494,3940,'Nirlon Non-Stick Aluminium 4-Piece Cookware Set, Red','81HonzACDBL','It is a four-piece non-stick aluminium set with three flat tawas and a fry pan, all with bakelite handles. It is gas-stove cookware, not induction. It has no ratings shown yet.'),
az('B0H7B37HQF',315,1248,'ATTRO Prime Treat Time Lunch Box with Ben Water Bottle Combo','512fDDzqneL','It is a school tiffin combo with a 560 ml insulated stainless steel lunch box with an airtight lid and a matching water bottle, in green and blue. It has no ratings yet.'),
az('B08WHXGQMN',2397,4795,'TIMEX Women Analog Watch with Green Dial and Gunmetal Bracelet','81PgoE6I8GL','It is a water-resistant analog watch for women with a round green dial and a gunmetal stainless steel bracelet. It is rated 3.4 out of 5 from only 6 ratings.'),
az('B07TLZCD25',2030,3134,'Neelam 24 Gauge Stainless Steel 42-Piece Dinner Set','61AfdHHjFaL','It is a 42-piece stainless steel dinner set in 24 gauge steel with slightly deep plates, bowls, glasses and serving pieces, a common pick for gifting. It is rated 4.1 out of 5 from 821 ratings.'),
az('B0B82QKYFD',1049,3499,'Fila Men 11010002 Shoes','619I8qXD0qL','It is a pair of Fila shoes for men. Pick your size first, since the price can differ by size. It is rated 4.5 out of 5 from only 6 ratings.'),
az('B0DCJNLCFN',514,1797,'Set Wet Fire Perfume for Men 100 ml, Pack of 3','61zc7qcGldL','It is a pack of three 100 ml Set Wet Fire eau de parfum bottles with a woody patchouli-led scent, often bought as a gift. It is rated 4.5 out of 5 from only 2 ratings.'),
az('B0H5QVJ2B6',1259,3800,'Crystal Stainless Steel Belly-Shaped Tope Set with Lids, Induction Compatible','81b860LwjsL','It is a set of induction-compatible stainless steel topes (patilas) with lids, in sizes from 1,100 ml to 2,400 ml, for everyday cooking and storing. It has only 1 rating so far.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1222a-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
