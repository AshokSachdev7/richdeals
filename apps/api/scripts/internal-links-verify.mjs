// Crawl every prod blog post, count rendered post->post inbound links. Orphans should equal redirected + NOINDEX_POSTS only.
// Usage: node scripts/internal-links-verify.mjs
const posts=(await (await fetch('https://richdeals.in/api/posts?lite=1&limit=2000')).json());const items=(posts.items||posts).map(p=>p.slug);
const set=new Set(items),inb={};let i=0,err=0;
async function w(){while(i<items.length){const s=items[i++];try{const h=await (await fetch('https://richdeals.in/blog/'+s)).text();for(const m of new Set([...h.matchAll(/href="\/blog\/([a-z0-9-]+)"/g)].map(m=>m[1])))if(m!==s&&set.has(m))inb[m]=(inb[m]||0)+1}catch{err++}}}
await Promise.all(Array.from({length:6},w));
const zero=items.filter(s=>!inb[s]);const v=items.map(s=>inb[s]||0).sort((a,b)=>a-b);
console.log('posts',items.length,'err',err,'orphans',zero.length,'min/med/max inbound',v[0],v[v.length>>1],v[v.length-1]);console.log(zero.slice(0,10).join('\n'));
