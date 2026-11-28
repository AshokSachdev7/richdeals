# DESIDIME-INGEST tick: 2026-11-28j (about 18:15 IST)

**Result:** **3 new deals went LIVE** (#17743–#17745, all Amazon). **1 stale LIVE duplicate was repriced** (#10956 Zebronics PixaPlay 63 Plus projector, ₹8,499 → ₹7,499) with a PriceHistory row. 2 other duplicates match the DB. 2 candidates were rejected for price drift. IndexNow returned **HTTP 200** for 7 URLs (4 slugs plus 3 hub URLs).

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count |
|---|---|
| Discovered | 31 |
| Dropped by filters / other-store | 22 (incl. ABCD cashback, a Play Store link; English Oven bread, an Amazon `/tez/` link and grocery) |
| Duplicates already in the DB | 3 (#17742 Sanfe, #10956 Zebronics, #1414 Livon) |
| Rejected within the last 24h | 1 (Digihaat Nafed Dalchini ₹18) |
| Fresh | 5 |

The legacy null-pid check (productId, slug suffix and affiliateUrl) found 0 hits for the 5 fresh pids.

## Pushed (Amazon, verified in the logged-in Playwright tab)

| id | Deal | Price | MRP | Off | Check |
|---|---|---|---|---|---|
| 17743 | RUBX rubber-coated hex dumbbells, 7.5 kg × 2 (15 kg pair) | ₹2,184 | ₹4,500 | 51% | `.a-price-whole` 2,184, M.R.P. from the `#centerCol` text, in stock, add-to-cart present |
| 17744 | Extra-large waterproof picnic/beach blanket (Colorful Line) | ₹699 | ₹1,499 | 53% | In stock, add-to-cart present |
| 17745 | adidas Men Fluidglow M running shoe | ₹1,655 | ₹4,299 | 62% | Apparel PDP; `.a-price-whole` read 1,655, in stock, add-to-cart present |

- **Push:** the bulk call returned `201 count 3`, and all 3 rows are LIVE.
- **₹ guard:** passed for every row.
- **Images:** the hiRes images, keyed by landingAsinColor, returned 200 on a HEAD check.
- **Prod spot-check:** #17743 and #17745 return 200.

## LIVE duplicates re-verified

| id | Item | Card | PDP now | Result |
|---|---|---|---|---|
| **10956** | **Zebronics PixaPlay 63 Plus native 1080p projector** | ₹6,904 | **₹7,499**, M.R.P. ₹26,999, in stock, add-to-cart present | **Repriced ₹8,499 → ₹7,499 (72% off).** The card price needs a bank or coupon offer |
| 1414 | Livon Hyaluron shampoo 340 ml | ₹102 | ₹120 (M.R.P. ₹325) | Matches the DB. The card price is after a coupon |
| 17742 | Sanfe GoFresh travel toothbrush ×5 | ₹83 | — | Pushed by tg-monitor 11-28r; matches |

- **How:** the #10956 update used `prisma.deal.update` (price, mrp, discountPct, title, description) and added a `PriceHistory` row for ₹7,499.
- **Guards:** the ₹ guard and the % guard both passed.
- **Slug:** not changed.
- **Prod:** the page returns 200.

## Rejects

| Item | Card | PDP now | Reason |
|---|---|---|---|
| Dubstep Pop 1200 speaker B0FCFWGB8V | ₹535 | ₹575 | Price up |
| Havells Adnis room heater B0FMXCD9WG | ₹1,566 | ₹1,990 | Price up; the card price needs a coupon |

Both were added to `data/dd-rejected.json` (2,370 entries).

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run for the 3 new slugs and the #10956 slug and returned **HTTP 200** for 7 URLs.
- **Sitemap:** the deals child is the top-100 pinned set, so new deals are `noindex` by design.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 18:15 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.10s, `/blog` 0.58s, `/sitemap.xml` 0.07s, `/feed.xml` 0.07s, `/api/deals` 0.08s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,138 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17745 / 17745 | OK, caught up |
| Posts on 11-28 (IST) | 2 (#643, #644) / coverless 0 / missing SEO fields 0 | OK; CONTENT-SEO runs at 18:39 |
| Unpushed commits | 0 before this report | OK |
| Still open | SCHEMA-AUDIT reports for 11-26 and 11-27 are missing (next run 11-29 04:39). 11-26 IST had 0 posts (outage gap). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
