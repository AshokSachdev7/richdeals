// Internal-link audit over every post body: broken/redirected targets, orphans (no inbound from other post BODIES).
// Template links (Keep reading + prev/next) are not counted here; use internal-links-verify.mjs for the rendered view.
// Usage: node scripts/internal-links-audit.cjs   (OUT=path.json optional)
const {PrismaClient}=require('@prisma/client');const p=new PrismaClient();
const red=require('../../web/post-redirects.json');
(async()=>{const posts=await p.post.findMany({select:{slug:true,body:true}});const pset=new Set(posts.map(x=>x.slug));
const deals=new Map((await p.deal.findMany({select:{slug:true,status:true}})).map(d=>[d.slug,d.status]));
const STATIC=new Set(['','offers','blog','guides','stores','categories','freebies','coupons','best','compare','alternatives','forum','about','disclosure','contact','privacy','terms','submit','search','account']);
const inbound={},bad={},stat={post:0,deal:0,dealExpired:0,static:0,store:0,cat:0,best:0,redir:0,broken:0,other:0};let total=0;const noOut=[];
for(const x of posts){const ls=[...x.body.matchAll(/\]\((?:https:\/\/(?:www\.)?richdeals\.in)?(\/[^)\s#?]*)[^)]*\)/g)].map(m=>m[1].replace(/\/$/,''));
 let outPosts=0;
 for(const l of ls){total++;const seg=l.split('/').filter(Boolean);
  if(seg[0]==='blog'&&seg[1]){const s=seg[1];if(s in red){stat.redir++;(bad[l]=bad[l]||[]).push(x.slug+' (redirect)')}else if(pset.has(s)){stat.post++;if(s!==x.slug){inbound[s]=(inbound[s]||0)+1;outPosts++}}else{stat.broken++;(bad[l]=bad[l]||[]).push(x.slug)}}
  else if(seg.length===1&&deals.has(seg[0])){deals.get(seg[0])==='LIVE'?stat.deal++:stat.dealExpired++}
  else if(seg.length<=1&&STATIC.has(seg[0]||'')){stat.static++}
  else if(seg[0]==='stores'){stat.store++}else if(seg[0]==='category'){stat.cat++}else if(seg[0]==='best'){stat.best++}
  else if(seg.length===1){stat.broken++;(bad[l]=bad[l]||[]).push(x.slug)}else stat.other++;}
 if(!outPosts)noOut.push(x.slug);}
const live=posts.filter(x=>!(x.slug in red));const orphan=live.filter(x=>!inbound[x.slug]);
console.log('posts',posts.length,'live',live.length,'links',total,JSON.stringify(stat));
console.log('orphans(no inbound from other posts)',orphan.length,'postsWithNoPostLinks',noOut.length);
const b=Object.entries(bad);console.log('broken/redirect targets',b.length);b.slice(0,25).forEach(([l,s])=>console.log(' ',l,'<-',s.length,s[0]));
require('fs').writeFileSync(process.env.OUT||'internal-links.json',JSON.stringify({orphans:orphan.map(x=>x.slug),noOut,bad},null,1));
await p.$disconnect()})();
