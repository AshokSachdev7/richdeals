# DESIDIME-INGEST tick: 2026-11-30i (about 16:20 IST)

**Result:** **6 new deals LIVE** (#18001 to #18006, all Amazon). The push returned HTTP 201 with count 6, and all 6 rows came back `created:true`. Every card price matched its PDP exactly. IndexNow returned **HTTP 200 for 9 urls** (6 slugs plus 3 hubs).

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count |
|---|---|
| Cards discovered (`/new` + homepage) | 35 |
| Dropped by JUNK / GROCERY / non-product filters | 16 |
| Resolved to a product | 16 |
| Already in the DB | 6: Ant Esports PS400 B0DF5KLWPR, LAKME Blush & Glow B0GSZ47PD1, Milton Oyster Casserole B0DXBWFF1Z, Skechers socks B0FD9R92Q7, Spotzero B0F9YQF74H, Blaupunkt B0DWX8J3JS |
| Rejected within the last 24h (`dd-rejected.json`) | 2: Apollo circle membership ₹2, Lenovo Idea Tab B0HBBGSJ2G |
| Fresh | 8 |
| Script-side skips among the fresh | 2: Flipkart TCL 75" QLED `TVSHAVHGVRBHBY9Q` at ₹59,490 (ld+json price drift), Bhima Gold 22k at ₹7,999 (category page, no ld+json) |
| Sent to Amazon PDP verification | 6 |

Other drops: Mivi Fort H880 and Noise Buds E1 (Flipkart `/a/p/b` pages, not a `/p/itm` product), SignoraWare (Amazon `/s?` search).

## Amazon PDP verification

PDPs were read through a same-origin fetch in logged-in Playwright tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- M.R.P.: the `#centerCol` M.R.P. line
- stock: `#availability` plus add-to-cart
- image: hiRes from `colorImages`, HEAD 200

All 6 were in stock, had an add-to-cart button, and showed no coupon badge.

| ASIN | Product | Card | PDP | M.R.P. | Off | Verdict |
|---|---|---|---|---|---|---|
| B09MJ4L2MM | Beardo Ultraglow SPF 50 PA+++ body lotion for men, 250 ml | ₹119 | ₹119 | ₹399 | 70% | **New** #18001 |
| B0D2KVQ1ZR | Binaca Pears men's white cotton sleeveless vest, pack of 5 | ₹350 | ₹350 | ₹995 | 65% | **New** #18002. The `psc` variant is pack of 5 |
| B01HS45UMI | HAP Kings men's white round-neck sleeveless vest, pack of 5 | ₹369 | ₹369 | ₹995 | 63% | **New** #18003 |
| B0CVL7MWSH | Selvel gold foil clear airtight containers, set of 3 (800 / 600 / 450 ml) | ₹399 | ₹399 | ₹5,999 | 93% | **New** #18004. The M.R.P. is inflated but it is what the PDP states |
| B0D8PQL3GW | MILTON Micro Meal Mega lunch box, 3 steel containers + insulated bag, Blue | ₹401 | ₹401 | ₹1,145 | 65% | **New** #18005 |
| B0DPCSZZFB | BabyGo Cooking Fun pretend kitchen play set | ₹284 | ₹284 | ₹999 | 72% | **New** #18006 |

## Dedup and copy check

- Before the push, all 6 ASINs were checked against the prod DB by `productId`, slug substring and affiliateUrl substring. That check also catches null-pid legacy rows. It found 0 matches.
- The push script's ₹ guard passed: every ₹ figure in the title, description and howTo equals the price or the M.R.P.
- The copy uses PDP facts only: size, pack count, container volumes and material.
- Affiliate: `https://www.amazon.in/dp/<ASIN>?tag=ashoksachdev-21`. The DesiDime source tag `desidime01-21` was stripped.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 9 urls` |
| Prod pages | `/beardo-ultraglow-spf-50-body-lotion-for-men-250-ml-b09mj4l2mm` returned 200, and `/babygo-cooking-fun-pretend-kitchen-play-set-b0dpcszzfb` returned 200 |
| Sitemap | ISR (30 min). New rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the deals immediately |

## CEO audit (about 16:22 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.09s, `/blog` 0.46s, `/sitemap.xml` 0.09s, `/feed.xml` 0.08s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,383 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #18006 (0 min old, this tick) | OK |
| Broadcast cursor | 18000 against a DB max of 18006. That gap is the 6 rows just pushed, and the external broadcast cron picks them up on its next run | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers few cards | Carried |
