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
 az('B0HJWRD4LW',2428,4999,'CareFoam Memory Foam Prone Pillow for Face-Down Sleeping','71e3KGZDVFL','It is a memory foam pillow shaped for face-down (prone) sleeping, with a cut-out that keeps the airway clear. It has only a couple of ratings so far.'),
 az('B0F53LP391',187,399,'Amazon Basics Printed Sofa Cover, 60 x 60 cm, Sky Blue (Pack of 2)','81-10lxhc0L','It is a pair of 60 x 60 cm printed plush polyester covers (140 GSM) for wooden sofa cushions, rated 3.3 out of 5.'),
 az('B0GPF15F6L',269,998,'PHILIPS DLC4160AT 18W USB-A to Type-C Braided Cable (2 m)','81UdeMHq-IL','It is a 2-metre nylon-braided USB-A to USB-C cable rated for 18 W fast charging, in crystal teal, rated 4.3 out of 5.'),
 az('B0D9GQLGCC',211,499,'Yardley London Floral Essence Shower Gel, Iris and Violet (500 ml)','61B8aiSxOvL','It is a 500 ml paraben-free and silicone-free shower gel with iris and violet oils, rated 4.3 out of 5.'),
 az('B0913GX9PW',614,1560,'Sumeet Thermo1000 Stainless Steel Vacuum Flask (1 Litre)','61CZlSRlcTL','It is an ISI-certified, double-walled 1-litre steel vacuum flask that the brand says keeps drinks hot or cold for up to 24 hours, rated 4.0 out of 5 from about 8,800 ratings.'),
 az('B09Y8QZD21',143,580,'Kobo WTG-65 Weight Lifting Gym Gloves','81SPmbKuunL','It is a pair of padded weight-lifting gloves for gym training that protect the palms from calluses, rated 3.3 out of 5.'),
 az('B0DK6XP17L',154,580,'Omega One Spirulina Fish Food, 1 mm Floating Pellets','81ifXVADuNL','It is a floating micro-pellet (1 mm) aquarium fish food with spirulina, for colour and growth across life stages. It is a new listing with no ratings yet.'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1210b-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
