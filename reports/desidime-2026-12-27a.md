# DesiDime ingest 2026-12-27a (00:34 IST)

Sweep: two passes. First pass 34 cards; second pass, after the filter fix below, 30 cards, 16 dropped as junk, 14 resolved to a product.
Result: 3 deals live, 4 repriced, 5 repeats re-read with no change. IndexNow HTTP 200 for 10 URLs.

## Pushed live

| Deal | Price | MRP | Store |
|---|---|---|---|
| Tower Non-Stick Induction Kadai 26 cm, 3.5 L | ₹1,199 | ₹2,899 | Amazon |
| TCL P6L 55-inch 4K LED Google TV (2026) | ₹29,999 | ₹74,990 | Flipkart |
| Hisense E75Q 65-inch QLED 4K TV | ₹49,990 | ₹89,999 | Flipkart |

Notes: the DesiDime TV prices (₹26,549 and ₹36,640) need card offers, so the page price is published. The kadai has a ₹276 coupon, shown as a coupon note only.

## Repriced

These four rows were live with old prices.

| Deal | Old | New | Note |
|---|---|---|---|
| #5380 Acerpure air purifier | ₹9,566 | ₹9,999 | ₹2,814 coupon in the note |
| #5607 Cocosutra drinking chocolate | ₹289 | ₹677 | 15% off; the ₹500 coupon on DesiDime is not on the page |
| #9319 Cello chiller ice pack 3 L | ₹419 | ₹479 | 25% coupon in the note |
| #15883 CELLO Zenith bowls, set of 3 | ₹499 | ₹429 | page price ₹428.72 |

No change: #19468 TCL T6D 65-inch, #19427 Treo Milton Neuma, #19403 Cetaphil bar, #1489 iPhone 16, #19470 Boldfit sneakers.

## Rejected

- Havells 500 W mixer: Zepto, location-locked, price not readable.
- BHIM app and Amazon FunZone page: not products.
- Hindflame (Myntra) and a4 sticker notes: rejected within the last 24 hours.

## Filter fix

Titles starting with "[Apply N Coupon]" were dropped as junk because the filter matches the word "coupon". Five real products were lost this way today. `ingest-desidime.mjs` now removes that prefix before the junk test and keeps the coupon text in the output.

## CEO audit (00:31 IST)

- Home, offers, blog, sitemap, feed, deals API and llms.txt all return 200; www redirects to the main domain.
- 18,916 deals live before this push, 0 pending, 0 with a null price or image.
- 0 posts without a cover or SEO fields. 0 posts so far today (blog cron was due 00:39), 3 yesterday.
- Broadcast cursor equal to the newest deal id before this push. Crons 11 of 11. Nothing unpushed.
