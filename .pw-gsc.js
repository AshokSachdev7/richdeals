async (page) => { const slugs=["usb-wifi-adapter-vs-usb-c-ethernet-adapter-desktop-laptop-india-2026","add-bluetooth-to-pc-usb-bluetooth-5-3-adapter-guide-india-2026","find-hub-tracker-tag-india-pixel-tag-vs-budget-tags-2026","stand-mixer-vs-hand-mixer-atta-kneading-cake-baking-india","phone-tripod-vs-selfie-stick-vs-gimbal-which-to-buy-india","yoga-mat-thickness-4mm-vs-6mm-vs-8mm-eva-vs-tpe-vs-nbr-india","garment-steamer-vs-steam-iron-which-to-buy-india","on-ear-vs-over-ear-headphones-which-to-buy-india","robot-vacuum-vs-stick-vacuum-which-to-buy-india","quartz-vs-automatic-vs-solar-watch-which-to-buy-india"];
const out = [];
  const dismiss = async () => { for (const el of await page.getByRole('button', { name: 'Dismiss' }).all()) { try { if (await el.isVisible()) await el.click({ timeout: 3000 }); } catch {} } };
  for (const s of slugs) {
    await dismiss();
    const box = page.getByRole('combobox', { name: /Inspect any URL/ });
    await box.fill('https://richdeals.in/blog/' + s); await box.press('Enter');
    let st = '', res = 'timeout';
    try {
      await page.waitForTimeout(4000);
      await page.getByRole('button', { name: /Request indexing/ }).first().waitFor({ state: 'visible', timeout: 45000 });
      await page.waitForTimeout(2500);
      const b = await page.evaluate(() => document.body.innerText);
      st = /URL is on Google/.test(b) ? 'indexed' : /unknown to Google/.test(b) ? 'unknown' : /Discovered/.test(b) ? 'discovered' : /Crawled/.test(b) ? 'crawled' : '?';
      if (st === 'indexed') { out.push(s + '|' + st + '|skip'); continue; }
      await page.getByRole('button', { name: /Request indexing/ }).first().click();
      for (let i = 0; i < 45; i++) { await page.waitForTimeout(2000);
        const t = await page.evaluate(() => [...document.querySelectorAll('[role=alertdialog],[role=dialog]')].filter(d => d.offsetParent !== null).map(d => d.innerText).join(' '));
        if (/Indexing requested/.test(t)) { res = 'ok'; break; } if (/[Qq]uota/.test(t)) { res = 'QUOTA'; break; } if (/went wrong/.test(t)) { res = 'err'; break; } }
    } catch (e) { res = 'ERR'; }
    out.push(s + '|' + st + '|' + res);
    if (res === 'QUOTA') break;
  }
  await dismiss();
  return JSON.stringify(out); }