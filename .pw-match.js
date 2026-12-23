async (page) => { const c=[{"i":0,"t":"Noise Pure Pods Wireless Open Ear Earbuds with AirWave™ Tech","id":"51H7nL71tRL"},{"i":1,"t":"Mini UPS for WiFi Router, 12V Router UPS with Up to 8 Hours ","id":"61z6oPhfggL"},{"i":4,"t":"Noise Buds VS102 Plus Wireless Earbuds, Bluetooth Earbuds wi","id":"61Sok9EsgjL"},{"i":5,"t":"Noise Buds VS601 Wireless Earbuds, Bluetooth Earbuds with 50","id":"71Mq1GifNtL"}];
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