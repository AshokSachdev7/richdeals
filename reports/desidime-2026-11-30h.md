# DESIDIME-INGEST tick: 2026-11-30h (about 14:30 IST)

**Result:** **5 new deals LIVE** (#17991 to #17995, all Amazon). The push returned HTTP 201 with count 5, and all 5 rows came back `created:true`. 5 candidates were rejected at the PDP. IndexNow returned **HTTP 200 for 8 urls** (5 slugs plus 3 hubs).

## Stage 1

Command: `node scripts/ingest-desidime.mjs <out.json>`, cards only, with no per-deal page fetch.

DesiDime returned a 0-card page in each run: run 1 got `/new` at 5,576 bytes, and run 2 got the homepage at 5,567 bytes. A curl probe of `/new` between the runs returned 200 at 388,994 bytes, so the failure was transient. Together the two runs cover both pages.

| Step | Count |
|---|---|
| Cards discovered (run 1 + run 2) | 36 (16 + 20) |
| Dropped by JUNK, GROCERY, an unresolved visit link, or a non-product page | 13 (8 + 5) |
| Already in DB | 6 |
| Rejected within the last 24h (`dd-rejected.json`) | 3: B0HBBGSJ2G Lenovo, SMWHDA8AHFGEWKZY Samsung Watch8, B0B2RTC5CT Bepure B1 |
| Fresh candidates sent to PDP verification | 10, all Amazon |

Notable drops: V-Guard Zio and MILTON Hexa jar (visit link unresolved), the Flipkart 10 Supercoins gamification page, and the Apollo circle membership at ₹2 (a membership rather than a product, with no ld+json).

## Amazon PDP verification

PDPs were read through a same-origin fetch in logged-in Playwright tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- M.R.P.: the `#centerCol` M.R.P. line
- stock: `#availability` plus add-to-cart
- image: hiRes from `colorImages`, HEAD 200

| ASIN | Product | Card | PDP | M.R.P. | Off | Stock | Verdict |
|---|---|---|---|---|---|---|---|
| B0DDQBCM3Z | Fastrack Jupitor R2 Smart Watch, 1.38" TFT | ₹1,430 | ₹1,430 | ₹3,999 | 64% | In stock | **New** #17991 |
| B0H4RYXR64 | Bajaj Prohot 5 L Instant Water Heater, 3 kW, vertical | ₹4,099 | ₹4,099 | ₹7,320 | 44% | In stock | **New** #17992 |
| B0FC2YFSN4 | boAt Airdopes 219, 4 mics ENx, 40H battery | ₹899 | ₹899 | ₹3,990 | 77% | In stock | **New** #17993 |
| B0H4MH316X | ASICS Gel-Venture 11 Running Shoes | ₹3,999 | ₹3,999 | ₹7,999 | 50% | In stock | **New** #17994 |
| B0G59SJJ5M | LAKME Eyeconic Regime Kit (kajal, eyeliner, mascara, pack of 3) | ₹389 | ₹389 | ₹949 | 59% | Ships in 1-2 days, add-to-cart present | **New** #17995. The description says "available to ship in 1-2 days", not "in stock" |
| B01LXJCXXM | Van Heusen Men Colour Fresh Briefs | ₹99 | ₹339 | n/a | n/a | n/a | Reject: price drift |
| B0GFLHF8CC | Satin scrunchies | ₹2 | No price | n/a | n/a | No add-to-cart | Reject: unavailable |
| B07VX71FZP | Solimo room heater | ₹1,049 | ₹1,099 | n/a | n/a | n/a | Reject: price drift |
| B0FDL2X3PX | Milton Halo 900 | ₹209 | ₹420 | n/a | n/a | n/a | Reject: price drift |
| B09Q5LQR25 | ORIONZ 925 silver stud | ₹784 | ₹799 | ₹2,448 | n/a | n/a | Reject: price drift. The PDP shows a coupon badge, so the card price is after the coupon |

All 5 rejects were written to `data/dd-rejected.json` with `Date.now()`.

## Already in DB

| ASIN / pid | Product |
|---|---|
| B0F9YQF74H | Spotzero |
| B0DWX8J3JS | Blaupunkt |
| APFHR9VZEUZEJZJV | Eureka Forbes |
| B0BNN1HC8D | USTRAA (#17942) |
| B0GMQPZ92Z | Bosch 207L |
| B086374DS9 | Activa 15L |

## Dedup and copy check

- Before the push, all 5 new ASINs were checked against the prod DB by `productId`, slug substring and affiliateUrl substring. That check also catches null-pid legacy rows. None matched.
- The push script's ₹ guard passed: every ₹ figure in the title, description and howTo equals the price or the M.R.P. The copy uses only facts from the PDP titles.
- Affiliate: `https://www.amazon.in/dp/<ASIN>?tag=ashoksachdev-21`. DesiDime's `desidime01-21` tag was stripped.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 8 urls` |
| Prod page | `/boat-airdopes-219-tws-earbuds-b0fc2yfsn4` returned 200 |
| Sitemap | ISR (30 min). New rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the deals immediately |

## CEO audit (about 14:32 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.19s, `/offers` 0.08s, `/blog` 0.57s, `/sitemap.xml` 0.06s, `/feed.xml` 0.10s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,372 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17995 (0 min old, this tick) | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers few cards | Carried |
