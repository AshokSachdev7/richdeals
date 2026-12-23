async (page) => { const c=[{"i":6,"t":"GIGABYTE GV-N506TWF2OC-8GD | GeForce RTX 5060 Ti WINDFORCE 2","id":"714DnFqUk1L"},{"i":10,"t":"GadgetBite Veltro Laptop Bag 25 Ltrs Large 4 Compartment Lap","id":"81jjN9Og5L"},{"i":21,"t":"SIMPARTE Borosilicate Glass Mixing & Serving Bowl Set of 4, ","id":"61q9U5MrVL"},{"i":22,"t":"HOPPUP Stryke S3 Gaming Earbuds with 35ms Low Latency, BT v6","id":"610353s2Q6L"}];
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