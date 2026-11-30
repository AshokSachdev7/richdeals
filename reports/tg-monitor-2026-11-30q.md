# TELEGRAM-DEAL-MONITOR tick: 2026-11-30q (about 16:45 IST)

**Result:** **2 new deals LIVE** (#18007 and #18008, both Amazon) and **1 repriced**. The push returned HTTP 201 with count 2, and both rows came back `created:true`. IndexNow returned **HTTP 200 for 6 urls** (3 slugs plus 3 hubs).
- **CELLO Crystal 1 L bottles, set of 6:** the post said ₹179 but the PDP reads ₹399, so the post was rejected for price drift. DB row #6340 still showed ₹179 from 11-20, and its howTo carried a stale "₹169". The row was **repriced to ₹399** (M.R.P. ₹540, 26% off), its copy was rewritten, and a PriceHistory row was written.
- **Cetaphil Baby bar, 3 x 100 g:** the PDP price of ₹428 matches the post, but the PDP shows no M.R.P. and says "Only 1 left in stock". Skipped. The ASIN was already in the seen list from an earlier tick.

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. Playwright was healthy, so the `t.me/s` fallback was not needed.
- One `browser_evaluate` read the sidebar. Dealzone was then opened with a trusted click on `a[href="#-1003222915238"]` to read its posts since 15:39.

| Post since the 15:44 tick | Link | Status |
|---|---|---|
| CoolzTricks 16:02, "Kenstar 5.5 Ltr Instant Water Geyser @3099" | `amzn.to/4zPUeVC` → B07TPWV4ZZ (source tag `al12m17-21`) | **New**, #18007 |
| CoolzTricks 16:03, "fast 428" | `amzn.to/3Vuxuwj` → B0HG97GN9R (source tag `al12m17-21`) | Skip: no M.R.P. on the PDP, 1 left in stock |
| Dealzone 16:12, "75" | `link.amazon/B09hzylqU` → B0GCWYHJJG (source tag `glitzdeal05-21`) | **New**, #18008 |
| Dealzone 16:10, "CELLO Water Bottles Set Of 6, 1 Ltr Each at 179" | `link.amazon/B06Aj8oCw` → B01BYBTRAM (source tag `glitzdeal05-21`) | Duplicate of #6340. Price drift reject. **DB repriced** |
| CoolzTricks 15:58, water heaters | n/a | Skip: multi-link category post |
| Dealdost 15:55, Croma Black Friday | `bitl.li` | Skip: sale promo |
| SB Loots 15:47, geysers | several `amazn.lt` links | Skip: category post |
| RichDeals 16:39 | n/a | Skip: our own channel |
| All other groups | n/a | Unchanged, already handled |

## Shortlinks and PDP verification

Every ASIN came from the resolved `/dp/` URL, not from the shortlink code. PDPs were read through a same-origin fetch in logged-in tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- M.R.P.: the `#centerCol` M.R.P. line
- stock: `#availability` plus add-to-cart
- image: hiRes from `colorImages`, HEAD 200

None of the 4 PDPs served a captcha or showed a coupon badge.

| ASIN | Product | Post | PDP | M.R.P. | Off | Stock | Verdict |
|---|---|---|---|---|---|---|---|
| B07TPWV4ZZ | Kenstar Jacuzzi Neo 5.5 L instant water heater, 3000 W, White | ₹3,099 | ₹3,099 | ₹7,990 | 61% | In stock, add-to-cart present | **New** #18007 |
| B0GCWYHJJG | APPUCOCO adjustable foldable metal mobile phone stand | ₹75 | ₹75 | ₹299 | 75% | In stock, add-to-cart present | **New** #18008 |
| B0HG97GN9R | Cetaphil Baby mild cleansing bar, 3 x 100 g | ₹428 | ₹428 | none shown | n/a | Only 1 left | Skip |
| B01BYBTRAM | CELLO Crystal 1 L water bottles, set of 6, Blue | ₹179 | ₹399 | ₹540 | 26% | In stock, add-to-cart present | Duplicate of #6340 (DB ₹179). Post price drifted by ₹220. **DB repriced to ₹399** |

The push script's ₹ guard passed: every ₹ figure equals the price or the M.R.P. Affiliate links are `https://www.amazon.in/dp/<ASIN>?tag=ashoksachdev-21`, with the source tags stripped.

## Reprice of #6340

Done with `prisma.deal.update` plus `priceHistory.create`. The last PriceHistory row dated from 2026-11-20 at ₹179.

- Price, M.R.P., `discountPct`, title, description and howTo all now read ₹399 / ₹540 / 26% off. The ₹ guard passed.
- The old howTo line "Check the ₹169 live price" disagreed with the ₹179 Offer price before this tick. It is gone now.
- The slug is unchanged (`cello-crystal-1l-water-bottles-set-of-6`), and the status is LIVE. The prod page returns 200.

## Seen list

`data/tg-multi-seen.json` gained 10 entries from 4 shortlinks (each stored as the full URL and as its code) and 2 ASINs. B0HG97GN9R and B01BYBTRAM were already present. The list now holds 6,152 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 6 urls` |
| Prod pages | The Kenstar, APPUCOCO and CELLO pages all returned 200 |
| Sitemap | ISR (30 min). These rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the changes immediately |

## CEO audit (about 16:47 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.16s, `/offers` 0.08s, `/blog` 0.59s, `/sitemap.xml` 0.07s, `/feed.xml` 0.09s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,385 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #18008 (0 min old, this tick) | OK |
| Broadcast cursor | Was 18000 at the last audit, against a DB max now of 18008. The external broadcast cron picks up the gap on its next run | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers few cards | Carried |
