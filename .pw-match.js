async (page) => { const c=[{"i":3,"t":"Halonix 60-watt LED Batten/Tubelight | 4-ft LED Batten for L","id":"51oksf6ZVaL"},{"i":7,"t":"Pureit P15 15 Litre Vertical Storage Water Geyser | 5 Star B","id":"41A3glilGyL"},{"i":8,"t":"Amazon Basics Car Window Hammer & Emergency Seat Belt Cutter","id":"71SOrTL1nuL"},{"i":12,"t":"Panasonic 30W LED Surface Spot Light, 4kV Surge Protection, ","id":"51xrUz3BbNL"},{"i":13,"t":"BOSCH TrueMixx 750 W Mixer Grinder, 750W 3 Jar Green MG4413C","id":"711SoxmOz6L"},{"i":19,"t":"wipro Garnet 50 mtr LED Strip Light| 96 LEDs/mtr | Ice Blue ","id":"71U8L7SbsKL"},{"i":20,"t":"boAt 48W Fast Car Charger for Mobile & Accessories (Dune Tit","id":"71y3sGgAp3L"},{"i":22,"t":"Cockatoo Kids Tennis Set ABS Rackets and 2 Soft Balls Outdoo","id":"81t3WdvrTnL"},{"i":44,"t":"New BAJAJ Ninja Series Carve 750 Mixer Grinder (3 Jars, Whit","id":"51rhdO8ivzL"},{"i":49,"t":"FRONTECH Portable Monitor 15.6\" (39.62cm) FHD IPS 10000mAh, ","id":"71Ronfs932L"},{"i":54,"t":"Beurer MN9X Multigroomer Men's Trimmer|Stainless Stee1 Blade","id":"41ruIsLBu8L"},{"i":55,"t":"Maharaja Whiteline Combo Pack Mixer Grinder 500w and Dry Iro","id":"61-wCsyZMsL"}];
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