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
const ajio=(id,path,price,mrp,name,image,blurb)=>mk('Ajio',id,price,mrp,name,image,blurb,`https://linksredirect.com/?cid=527&source=linkkit&url=${encodeURIComponent('https://www.ajio.com/'+path+'/p/'+id)}`,'Ajio');
const deals=[
 ajio('442260321_charcoal','matchitt-men-geometric-woven-reversible-muffler',150,499,'MATCHITT Men Geometric Woven Reversible Muffler (Charcoal)','https://assets-jiocdn.ajio.com/medias/sys_master/root/20230925/sRGO/6511bc9dddf7791519001c72/-78Wx98H-442260321-charcoal-MODEL.jpg','It is a reversible woven muffler for men with a geometric pattern, a simple winter add-on for jackets and coats.'),
 ajio('466619281_pink','li-l-tomatoes-tie-dye-nightwear-set',193,2149,"LI'L TOMATOES Girls Tie and Dye Nightwear Set (Pink)",'https://assets-jiocdn.ajio.com/medias/sys_master/root/20230923/uloG/650e1287afa4cf41f5003701/-78Wx98H-466619281-pink-MODEL.jpg','It is a two-piece tie-and-dye nightwear set for girls from LI’L TOMATOES. Check that your size is listed at this price, as sizes sell out unevenly.'),
];
for(const d of deals)guard(d.title+d.description+d.howTo,[d.price,d.mrp]);
const have=await p.deal.findMany({where:{productId:{in:deals.map(d=>d.productId)}},select:{productId:true}});
if(have.length){console.log('DUP abort',have);process.exit(1)}
if(process.argv[2]==='dry'){for(const d of deals)console.log((await fetch(d.image,{method:'HEAD'})).status,d.discountPct,d.slug);process.exit(0)}
const res=await fetch('http://localhost:4000/admin/deals/bulk',{method:'POST',headers:{'content-type':'application/json','x-admin-key':process.env.ADMIN_KEY},body:JSON.stringify({deals})});
const j=await res.json();console.log(res.status,'count',j.count,JSON.stringify((j.results||[]).filter(x=>!x.ok||!x.created)));
console.log(deals.map(d=>d.slug).join(' '));
await p.$disconnect();
