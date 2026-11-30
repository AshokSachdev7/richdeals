# DESIDIME-INGEST tick: 2026-11-30g (about 12:30 IST)

**Result:** **7 new deals LIVE** (#17977 to #17983, all Amazon). The push returned HTTP 201 with count 7, and every row came back `created:true`. 6 were rejected (5 Amazon drift/unavailable plus 1 Flipkart drift). IndexNow returned **HTTP 200 for 10 urls** (7 slugs plus 3 hubs).

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count |
|---|---|
| Cards discovered (`/new` plus homepage) | 37 |
| Junk, grocery, or category/sale landing pages dropped | 13 (incl. Myntra puma-motorsport, Ajio men-footwear category, Bear House sale, Victoria Secret sale) |
| Resolved to a single product | 20 |
| Already in DB | 5 |
| Rejected within the last 24h | 2 (Samsung Watch8 Classic, Bepure B1) |
| Fresh candidates | 13 |

## Amazon PDP verification (logged-in Playwright tab, same-origin fetch)

Read: price `#corePriceDisplay_desktop_feature_div .a-price-whole`, MRP from the `#centerCol` M.R.P. line, stock from `#availability` plus `#add-to-cart-button`, image from hiRes keyed by `landingAsinColor` (`data-old-hires` fallback), HEAD 200.

| DD id | ASIN | Product | Card | PDP | M.R.P. | Off | Stock | Verdict |
|---|---|---|---|---|---|---|---|---|
| 2203912 | B0F3NDJYQG | GAP men skinny fit mid rise jeans, Navy | ₹899 | ₹899 | ₹2,999 | 70% | "Only 4 left", add-to-cart | **New** |
| 2203909 | B071HWXB7H | Spotzero by Milton Comfy Super cloth brush, Aqua Green | ₹58 | ₹58 | ₹165 | 65% | Add-to-cart | **New** |
| 2203904 | B0GC77TY5W | Levi's 505 straight fit jeans, Mid Indigo | ₹1,085 | ₹1,085 | ₹3,499 | 69% | Add-to-cart | **New** |
| 2203903 | B0DTQZF6DT | TIMEX analog women's watch, White | ₹5,097 | ₹5,097 | ₹8,495 | 40% | Add-to-cart | **New** |
| 2203896 | B0FTTC4Z9R | RR Signature Centrino 5L instant water heater | ₹2,699 | ₹2,699 | ₹5,990 | 55% | Add-to-cart | **New** |
| 2203893 | B08TGWLK5W | Wild Stone Forest Spice perfume 100ml | ₹284 | ₹284 | ₹649 | 56% | Add-to-cart | **New** |
| 2203888 | B0B2P36M85 | Go24 pexpo steel bottle 750ml, Chromo Silver | ₹184 | ₹184 | ₹349 | 47% | Add-to-cart | **New** |
| 2203908 | B0BQC4Y4TP | Samsung 653L fridge | ₹63,740 | ₹80,990 | ₹1,13,000 | n/a | n/a | Rejected: drift |
| 2203906 | B0GRB3FBBB | OnePlus Nord 6 8/256 | ₹42,096 | ₹46,999 | n/a | n/a | n/a | Rejected: drift (card price is post bank offer) |
| 2203898 | B0G1MTH9YK | MILTON Juwel | ₹307 (card says 1500) | ₹533 | ₹780 | n/a | n/a | Rejected: drift, and the PDP is "Juwel 1000" |
| 2203897 | B0DHZFDGWF | Spotzero disinfectant 1000ml | ₹84 | none | n/a | n/a | No add-to-cart | Rejected: unavailable |
| 2203571 | B0HBBGSJ2G | Lenovo Idea Tab 6+128 5G | ₹20,110 | ₹24,659 | ₹49,000 | n/a | n/a | Rejected: drift |

## Flipkart (Playwright tab 2, ld+json)

| DD id | PID | Product | Card | ld+json | Verdict |
|---|---|---|---|---|---|
| 2203894 | APRHHZGFYZUY5FN2 | AREVOX PVC home use apron XL, Brown | ₹85 | ₹212, InStock | Rejected: drift |

## Already in DB

HP H300 B0D1XVTKR5, Pigeon cooker B0H9R2R5JR, Spotzero dish cloth B0F9YQF74H, Blaupunkt SBW Chicago 20 B0DWX8J3JS, Eureka Forbes AP175 APFHR9VZEUZEJZJV.

## Dedup and copy check

- All 8 PDP-verified candidates checked against the prod DB by `productId`, slug substring and affiliateUrl substring (catches null-productId legacy rows): 0 hits.
- Copy check: every ₹ figure in title, description and howTo equals price or MRP; every % equals `discountPct` (the RR "20% more hot water" is the brand's Whirflow claim from the PDP); computed discount matches for all 7.
- 6 rejects written to `data/dd-rejected.json` with `Date.now()`.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` with 7 slugs returned **HTTP 200, 10 urls** |
| Prod page | `/rr-signature-centrino-5l-instant-water-heater-b0fttc4z9r` returned 200 |
| Sitemap | ISR (30 min). New rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the deals immediately |

## CEO audit (about 12:32 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.09s, `/blog` 0.50s, `/sitemap.xml` 0.06s, `/feed.xml` 0.10s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,360 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17983 (0 min old, this tick) | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers few cards | Carried |
