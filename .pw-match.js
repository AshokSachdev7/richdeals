async (page) => { const c=[{"i":3,"t":"Toy Imagine Kids Pottery Wheel Kit – DIY Battery Operated Po","id":"61Qjbu0ZqL"},{"i":5,"t":"VOKKA Thai Oud & Arabian Stories 200 ml | Pack of 2 x 100ml ","id":"51s40OQlb0L"},{"i":8,"t":"Freed Queen Energy & Smoking Hot Perfume for Women (80ml X 2","id":"716-33hcHL"},{"i":13,"t":"EM5 Tobacco Elixir Perfume for Men | Rich Tobacco, Woody & L","id":"71z6ndbo5eL"},{"i":16,"t":"MILTON Aspire 1500 Serving Casserole, Double Walled Inner St","id":"61X7rae-ZDL"}];
const res = await page.evaluate(async (c) => {
 const one = async (x) => { try {
  const h = await (await fetch('/s?k=' + encodeURIComponent(x.t.slice(0, 70)))).text();
  const d = new DOMParser().parseFromString(h, 'text/html');
  const items = [...d.querySelectorAll('[data-asin]')].filter(e => /^B0/.test(e.getAttribute('data-asin')||''));
  for (const e of items) { const im = e.querySelector('img'); const src = (im?.getAttribute('src')||'')+' '+(im?.getAttribute('srcset')||''); if (src.includes(x.id)) return x.i+'|'+e.getAttribute('data-asin')+'|img'; }
  for (const e of items.slice(0, 5)) { const a = e.getAttribute('data-asin'); const ph = await (await fetch('/dp/' + a)).text(); if (ph.includes(x.id)) return x.i+'|'+a+'|dp'; }
  return x.i+'|-'; } catch (er) { return x.i+'|ERR'; } };
 const out=[]; for (let i = 0; i < c.length; i += 4) out.push(...await Promise.all(c.slice(i, i + 4).map(one)));
 return out; }, c);
return JSON.stringify(res); }