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
const deals=[
 az('B0C8CTCSMZ',2472,5495,'Crocs Unisex Adult Off Grid Clog','5115gXSa8AL','It is a chunky-sole Crocs clog with a lugged outsole and a pivoting heel strap, rated 3.8 out of 5 from about 1,470 ratings. The price can vary by size and colour.'),
 az('B0BHDM99D5',5489,20999,'UAG Case with Kickstand and Hand Strap for Surface Pro 12/11/10/9','710n3WRBsJL','It is a rugged Urban Armor Gear case for Microsoft Surface Pro 9, 10, 11 and the 12-inch model, with a built-in kickstand, a hand strap and a pen holder, rated 4.3 out of 5.'),
 az('B08LHWWDVC',835,2999,"Lavie Women's Marma Crossbody Sling Bag",'81Mvcr-v-UL','It is a compact crossbody sling bag from Lavie with an adjustable strap, rated 4.0 out of 5 from about 4,700 ratings.'),
 az('B0F99Y7XCM',1299,7299,'Clapbox Heavy-Duty Practice Pad and Snare Stand','41Kl-aoZ7WL','It is a heavy-duty adjustable stand for a drum practice pad or snare drum, rated 4.5 out of 5 from a small number of ratings.'),
 mk('Flipkart','HBLHK8CPYG6ZQRTF',1701,6690,'SINGER Nutri Blender 500 W Juicer Mixer Grinder','https://rukmini1.flixcart.com/image/1500/1500/xif0q/hand-blender/a/i/z/nutricool-blender-nutricool-singer-resized-original-imahk8cp5kysh2dh.jpeg?q=70','It is a 500 W personal nutri blender from SINGER for smoothies, shakes and juices, with jars you can drink from.','https://www.flipkart.com/singer-nutri-blender-500-w-juicer-mixer-grinder/p/itmede3c1b45fd07?pid=HBLHK8CPYG6ZQRTF&affid=djhackraj','Flipkart'),
 mk('Flipkart','HBLGGDXFHZDPRZSJ',1196,1850,'SINGER Blend X 300 W Hand Blender (White, Black)','https://rukmini1.flixcart.com/image/1500/1500/xif0q/hand-blender/i/z/o/blend-x-singer-resized-original-imaggdxf62q6qpp4.jpeg?q=70','It is a 300 W stick hand blender from SINGER for soups, purees, lassi and batters, rated 3.7 out of 5 from a few reviews.','https://www.flipkart.com/singer-300-w-white-black-hand-blender/p/itmffc610ddf3d24?pid=HBLGGDXFHZDPRZSJ&affid=djhackraj','Flipkart'),
];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
