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
const fk=(pid,path,price,mrp,name,image,blurb)=>mk('Flipkart',pid,price,mrp,name,image,blurb,`https://www.flipkart.com/${path}?pid=${pid}&affid=djhackraj`,'Flipkart');
const deals=[
 az('B0D11KWH5R',585,1549,'Wildcraft Wiki Champ 3 Two-Compartment Backpack, 18 L (Ocean Blue)','51NnHjYqOCL','It is an 18-litre, two-compartment Wildcraft daypack sized for school or a light commute. It has only a few ratings so far (4.6 out of 5).'),
 fk('EXFHFKN9ZAYFYUPN','ultinopro-air-flow-axial-exhaust-copper-motor-rust-proof-dust-protection-150-mm-fan/p/itmd331d9500cad1',609,1550,'UltinoPro Air Flow 150 mm Axial Exhaust Fan with Copper Motor','https://rukmini1.flixcart.com/image/1500/1500/xif0q/exhaust-fan/n/k/7/air-flow-axial-exhaust-copper-motor-rust-proof-dust-protection-original-imahshzgztvxw6sf.jpeg?q=70','It is a 150 mm (6-inch) axial exhaust fan with a copper motor and a rust-proof, dust-protected body for a kitchen or bathroom window, rated 3.8 out of 5.'),
 fk('EXFGM6T9HTGWHFBG','unleash-storm-6-inch-axial-high-speed-100-copper-motor-150-mm-exhaust-fan/p/itmde31e1ec111d3',621,2499,'unleash Storm 6-inch High-Speed Axial Exhaust Fan with Copper Motor','https://rukmini1.flixcart.com/image/1500/1500/xif0q/exhaust-fan/z/o/l/storm-6-inch-axial-ventilation-exhaust-fan-for-kitchen-exhaust-resized-original-imagnybyjmuyjhnq.jpeg?q=70','It is a 150 mm (6-inch) high-speed axial exhaust fan with a 100% copper motor for kitchen or bathroom ventilation, rated 3.9 out of 5 from over 10,000 ratings.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1210e-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
