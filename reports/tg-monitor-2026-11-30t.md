# TELEGRAM-DEAL-MONITOR tick: 2026-11-30t (about 19:45 IST)

**Result:** **6 new deals LIVE** (#18032 to #18037, all Amazon). The push returned HTTP 201 with count 6. **2 existing deals repriced** (#11562, #5468) through `prisma.deal.update` plus a PriceHistory row. IndexNow returned **HTTP 200 for 11 urls** (8 slugs plus 3 hubs).

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. Playwright was healthy, so the `t.me/s` fallback was not needed.
- One `browser_evaluate` read the sidebar. Groups with new posts were opened with a trusted click on their `a[href="#<chatid>"]` row.

| Link | Resolved | Status |
|---|---|---|
| `link.amazon/B09O7Jk3m` | B00FLQ4EE6 | **New** |
| `link.amazon/B09ZZUp8b` | B0DCGGLMDN | **New** |
| `amzn.to/49tGpBi` | B0H41CLB1K | **New** |
| `amzn.to/4f3MLLd` | B0HL6D6ZZP | **New** |
| `amzn.to/4tuzxwL` | B0HDZTGKFM | **New** |
| `rogerkart.com/r/fubHpYW` | B0HFS61FF4 (source tag `rogerkart-21` stripped; `-w url_effective` did not resolve, so the Amazon URL was read from the HTML) | **New** |
| `link.amazon/B0iMWLZOo` | B0G4DCGKSN | Duplicate of #18026. PDP unchanged, no reprice |
| `amzn.to/4jb03YN` | B0G34Z8ZP2 | Duplicate of #11562. **Repriced** |
| `amazn.lt/DOsZSo5t` | B0H1JMCXHF | Duplicate of #5468. **Repriced**. Grocery, so it was not a new push |
| `link.amazon/B0gRkJreT` | B0G2RJQJW2 | Skip: Boost fish food, pet consumable with a fractional ₹596.xx price |
| `amazn.lt/BLLDxaJe` | B0FXFQJ173 | Reject: ZOOMELLA figurines. Price read "1" and `#availability` was empty |
| Crompton batten post | n/a | Skip: minimum buy is 2 |
| CF Shilajit post | n/a | Skip: supplement |

## Shortlinks and PDP verification

Every ASIN came from the resolved `/dp/` URL, not the shortlink code. Amazon PDPs were read through a same-origin fetch in logged-in tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- M.R.P.: the `#centerCol` M.R.P. line
- stock: `#availability` plus add-to-cart
- coupon: `[id*=coupon i]`
- image: `#landingImage[data-old-hires]`, HEAD 200

| ID | Product | PDP | M.R.P. | Off | Stock | Verdict |
|---|---|---|---|---|---|---|
| B00FLQ4EE6 | Cuisinart Advantage 12-piece knife set, Multicolor | ₹1,699 | ₹4,999 | 66% | In stock, ATC | **New** #18032 |
| B0DCGGLMDN | Pigeon by Stovekraft Trip multi-cook electric kettle, 600W, 0.8 L | ₹799 | ₹2,395 | 67% | In stock, ATC | **New** #18033 |
| B0H41CLB1K | Travel soap case with lid, leakproof | ₹141 | ₹299 | 53% | In stock, ATC | **New** #18034 |
| B0HL6D6ZZP | Radha Krishna wall-mounted key holder with hooks | ₹119 | ₹699 | 83% | In stock, ATC | **New** #18035. The post said ₹199; the PDP is cheaper and the PDP price was stored |
| B0HDZTGKFM | Waterproof PVC floral table cover, 60 x 40 in | ₹189 | ₹799 | 76% | In stock, ATC | **New** #18036 |
| B0HFS61FF4 | boAt Rockerz 430 Gen 2 wireless headphones | ₹1,199 | ₹2,490 | 52% | In stock, ATC | **New** #18037 |
| B0G34Z8ZP2 | Milton (#11562) | ₹349 | ₹399 | 13% | In stock, ATC | **Repriced** from ₹180 / ₹310. The post said ₹126, which is drift, so this was not treated as a new deal |
| B0H1JMCXHF | Saffola (#5468) | ₹225 | ₹470 | 52% | In stock, ATC | **Repriced** from ₹199 / no M.R.P. There is a 34% clip coupon, mentioned in the copy without a ₹ figure |
| B0G4DCGKSN | Home Centre Saga mirror (#18026) | ₹5,999 | ₹29,997 | 80% | In stock, ATC | Unchanged |

## Dedup and ₹ guard

- Before the push, all 6 new ASINs were checked against the prod DB by `productId`, slug substring and affiliateUrl substring (catches null-pid legacy rows): 0 matches.
- The push script's ₹ guard passed. Dry run: all 6 images HEAD 200. Links are `/dp/<ASIN>?tag=ashoksachdev-21`.
- Both reprices used `prisma.deal.update`, not the bulk upsert (which rewrites slugs), and each wrote a PriceHistory row. After the update, every ₹ in title, description and howTo equals the new price or M.R.P.
- #11562's howTo carried unverified claims ("set of 2", "no coupon"). It was replaced with the standard 3-step howTo using ₹349.

## Seen list

`data/tg-multi-seen.json` gained 31 entries: 11 shortlinks stored as full URL and as code, plus 11 ASINs (new, duplicates and rejects). It now holds 6,233 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 11 urls` (6 new and 2 repriced slugs, plus 3 hubs) |
| Prod pages | All 8 slugs returned 200 |
| Sitemap | ISR (30 min). New rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the deals immediately |

## CEO audit (about 19:45 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.09s, `/blog` 0.55s, `/sitemap.xml` 0.08s, `/feed.xml` 0.08s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW | 17,414 / 473 / 0 | OK |
| LIVE null price / null image | 0 / 0. The all-status count is 184 / 81, and every one of those rows is EXPIRED: junk that was delisted by design. Not rot | OK |
| Newest deal | #18037 (4 min old, this tick) | OK |
| Broadcast cursor | 18036 against a DB max of 18037. The external cron already picked up most of this batch | OK |
| Posts | 517 total, 0 coverless. Last 7 days (IST): 2, 2, 2, 0, 2, 2, 2 (11-26 = 0). 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead | Carried |
