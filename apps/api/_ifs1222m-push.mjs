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
az('B0GSV9NBXJ',453,2139,'VOKKA Thai Oud and Arabian Stories Perfume Gift Set, 2 x 100 ml','51s40OQlb0L','It is a two-bottle unisex Arabian-style eau de parfum gift set with an amber-woody oud profile (agarwood and Brazilian rosewood top notes). The M.R.P. is high and it has no ratings yet, so judge it on the selling price.'),
az('B0GCDW7VMV',298,1199,'EM5 Tobacco Elixir Eau de Parfum for Men','71z6ndbo5eL','It is a warm masculine eau de parfum with tobacco and Haitian vetiver top notes, elemi and saffron in the middle and a leather base, made for evening wear. It is rated 3.7 out of 5 from 135 ratings.'),
mk('Flipkart','OTYHQ3RD3DGFTVCF',232,999,'Kitchtoe Safari Theme Play Tent House for Kids','https://rukmini1.flixcart.com/image/1500/1500/xif0q/outdoor-toy/e/s/w/1-tent-house-for-kids-toys-for-boys-and-girls-safari-theme-pr-original-imahq3rdym7yz2wm.jpeg?q=70','It is a pop-up safari-print play tent for boys and girls that sets up indoors or on a balcony as a reading or play corner.','https://www.flipkart.com/kitchtoe-tent-house-kids-toys-boys-girls-safari-theme-pr/p/itm0e58425a3115a?pid=OTYHQ3RD3DGFTVCF&affid=djhackraj','Flipkart'),
mk('Flipkart','DDHGMMVPJA6CGDNC',374,1099,'Barbie Scientist Doll 12 inch with Accessories','https://rukmini1.flixcart.com/image/1500/1500/xif0q/doll-doll-house/r/f/p/scientist-doll-12-inches-with-accessories-ideal-for-ages-3-years-resized-original-imagmmvrxbgnzcby.jpeg?q=70','It is a 12 inch Barbie scientist career doll with lab accessories, suited to ages 3 and up and a handy Christmas gift.','https://www.flipkart.com/barbie-scientist-doll-12-inches-accessories/p/itmd089bc97059e5?pid=DDHGMMVPJA6CGDNC&affid=djhackraj','Flipkart'),
mk('Flipkart','TMRHNCSQYGDVHAG3',599,1199,'NOVA NHT 1095 Cordless Beard Trimmer, 90 min Runtime','https://rukmini1.flixcart.com/image/1500/1500/xif0q/trimmer/2/r/a/0-5-7-mm-nht-1095-stainless-steel-cordless-nova-original-imahty6hayydtqyy.jpeg?q=70','It is a cordless beard trimmer with stainless steel blades, about 90 minutes of runtime and five length settings for everyday grooming.','https://www.flipkart.com/nova-nht-1095-trimmer-90-min-runtime-5-length-settings/p/itm19e8e00c4488e?pid=TMRHNCSQYGDVHAG3&affid=djhackraj','Flipkart'),
];
const SRC=JSON.parse((await import('node:fs')).readFileSync('_ifs1222m-src.json','utf8'));for(const d of deals)d.sourceSlug=SRC[d.productId];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
for(const d of deals){const s=(await fetch(d.image,{method:'HEAD'})).status;if(s!==200){console.log('IMG gate',s,d.productId,d.image);process.exit(1)}} // IMG gate
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
