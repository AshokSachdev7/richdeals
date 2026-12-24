// Fix stale "check the price shows ₹X" claims in LIVE deal howTo steps -> current price. Coupon/bank/delivery amounts untouched.
const {PrismaClient}=require('@prisma/client');const p=new PrismaClient();
(async()=>{const ds=await p.deal.findMany({where:{status:'LIVE',price:{not:null}},select:{id:true,price:true,mrp:true,howTo:true}});
let n=0,steps=0;const left=[];
for(const d of ds){if(!Array.isArray(d.howTo))continue;const P='₹'+d.price.toLocaleString('en-IN');const ok=v=>v===d.price||v===d.mrp;
 const fix=s=>{let t=s;
  if(/price/i.test(t))t=t.replace(/\b(shows(?: around)?|reads|is still|verified at)\s+₹([\d,]+)/g,(m,w,v)=>ok(+v.replace(/,/g,''))?m:`${w} ${P}`);
  t=t.replace(/\bthe ₹([\d,]+) live price/g,(m,v)=>ok(+v.replace(/,/g,''))?m:`the ${P} live price`);
  t=t.replace(/\band ₹([\d,]+) price/g,(m,v)=>ok(+v.replace(/,/g,''))?m:`and ${P} price`);return t;};
 const h=d.howTo.map(fix);const ch=h.filter((s,i)=>s!==d.howTo[i]).length;
 if(ch){n++;steps+=ch;if(process.argv[2]==='go')await p.deal.update({where:{id:d.id},data:{howTo:h}});if(n<=3)console.log(d.id,JSON.stringify(d.howTo.filter((s,i)=>s!==h[i])),'->',JSON.stringify(h.filter((s,i)=>s!==d.howTo[i])))}}
console.log(process.argv[2]==='go'?'APPLIED':'DRY','deals',n,'steps',steps);await p.$disconnect()})();
