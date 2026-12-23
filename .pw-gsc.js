async (page) => { const slugs=["rat-trap-cage-vs-glue-pad-vs-poison-humane-home-india-2026","inner-lid-vs-outer-lid-pressure-cooker-which-to-buy-india-2026","baby-walker-vs-push-walker-india-which-is-safer","steel-vs-glass-vs-insulated-lunch-box-office-school-india","motorised-vs-manual-recliner-sofa-india-2026","belt-size-guide-leather-vs-pu-vs-canvas-india","hair-straightener-ceramic-vs-titanium-temperature-by-hair-type-india"];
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