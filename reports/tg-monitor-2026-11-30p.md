# TELEGRAM-DEAL-MONITOR tick: 2026-11-30p (about 15:45 IST)

**Result:** **0 new deals, 1 repriced.** Both Amazon posts were reposts of deals that are already LIVE.
- **MILTON 350 ml snack box:** the post said ₹135, but the PDP reads ₹308. The post was rejected for price drift. The DB row #12625 still showed the stale ₹193 from 10-06, so it was **repriced to ₹308** (M.R.P. ₹385, 20% off) and a PriceHistory row was written.
- **Saffola Honey 1 kg:** the PDP still reads ₹202, the same as #17139, so no change was needed.

IndexNow returned **HTTP 200 for 4 urls** (1 slug plus 3 hubs).

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. Playwright was healthy, so the `t.me/s` fallback was not needed.
- One `browser_evaluate` over `.chat-list .ListItem.Chat` read every group's newest post.

| Post since the 14:44 tick | Link | Status |
|---|---|---|
| CoolzTricks 15:08, MILTON inner steel PU insulated lunchbox 350 ml, ₹135 | `amzn.to/4kDNpmb` → B0F6V8VQQN (source tag `al12m17-21`) | Duplicate of #12625. Price drift reject. **DB repriced** |
| Dealzone 15:39, "60% Off: Saffola Honey Active, 1 Kg at 202" | `link.amazon/B03OcTe7F` → B08B44K4YS (source tag `glitzdeal05-21`) | Duplicate of #17139. Price unchanged |
| CoolzTricks 15:10, Ajio Spykar / Levi's | n/a | Skip: category |
| CoolzTricks, "Flipkart BBD & Amazon Sale, join now" | n/a | Skip: promo ad |
| RichDeals 15:04, VW TV | n/a | Skip: our own channel |
| All other groups | n/a | Unchanged, already handled |

## Shortlinks and PDP verification

Every ASIN came from the resolved `/dp/` URL, not from the shortlink code. PDPs were read through a same-origin fetch in logged-in tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- M.R.P.: the `#centerCol` M.R.P. line
- stock: `#availability` plus add-to-cart

| ASIN | Product | Post | PDP | M.R.P. | Off | Stock | Verdict |
|---|---|---|---|---|---|---|---|
| B0F6V8VQQN | MILTON Snack Box Small, inner steel, PU insulated, 350 ml, Beige | ₹135 | ₹308 | ₹385 | 20% | In stock, add-to-cart present, no coupon badge | Duplicate of #12625 (DB ₹193). Post price drifted by ₹173. **DB repriced to ₹308** |
| B08B44K4YS | Saffola Honey Active 1 kg | ₹202 | ₹202 | ₹499 | 60% | In stock, add-to-cart present, no coupon badge | Duplicate of #17139 (DB ₹202). Verified, no change |

## Reprice of #12625

Done with `prisma.deal.update` plus `priceHistory.create`. The last PriceHistory row dated from 2026-10-06 at ₹193, so the page was showing a stale Offer price.

- Price, M.R.P., `discountPct`, title, description and howTo all now read ₹308 / ₹385 / 20% off. The ₹ guard passed: the only figures are ₹308, ₹385 and the ₹77 saving.
- The old "3.8 stars by 1,803 buyers" sentence and the "1-year warranty" line were dropped. Neither was re-checked this tick, so neither was carried forward.
- The slug is unchanged (`milton-snack-box-small-350-ml-insulated-steel-lunch-box-beige-b0f6v8vqqn`), and the status is LIVE. The prod page returns 200.

## Seen list

`data/tg-multi-seen.json` gained 3 entries from 2 shortlinks and 2 ASINs. One of the four was already present. The list now holds 6,142 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 4 urls` |
| Prod page | `/milton-snack-box-small-350-ml-insulated-steel-lunch-box-beige-b0f6v8vqqn` returned 200 |
| Sitemap | ISR (30 min). #12625 sits outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the new price immediately |

## CEO audit (about 15:47 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.09s, `/blog` 0.60s, `/sitemap.xml` 0.09s, `/feed.xml` 0.07s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,377 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #18000 (43 min old, ingest 11-30h) | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers few cards | Carried |
