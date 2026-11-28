# DESIDIME-INGEST tick: 2026-11-28l (about 22:30 IST)

**Result:** **2 new deals went LIVE** (#17817–#17818, both Amazon). 7 fresh candidates were rejected after a PDP read (3 for price drift, 1 with no price and no add-to-cart, 3 Hamaramall pages with no ld+json). IndexNow returned **HTTP 200** for 5 URLs (2 slugs plus 3 hub URLs).

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count |
|---|---|
| Discovered | 34 |
| Dropped (JUNK / GROCERY filters, other-store or non-product) | 21 |
| Resolved to a product | 13 |
| Duplicates already in the DB | 1 (B0GP18J4BT Sanfe GoFresh toothbrush, ₹83) |
| Rejected in the last 24h | 3 (Croma Dreame Gleam 3a9ad170c423 ₹4,859; Cuisinart B073S5JHRV ₹15,457; KTC monitor B0GDF53VKF ₹12,937) |
| Fresh, read on the PDP | 9 |

- **Dedup:** productId, slug suffix and affiliateUrl, which also catches legacy rows with a null pid.

## Pushed

| id | Deal | Store | Price | MRP | Off |
|---|---|---|---|---|---|
| 17817 | Geonix Befit U2 USB 3.0 to Type-C OTG converter | Amazon | ₹57 | ₹499 | 89% |
| 17818 | Metal Lord Krishna idol with Kamdhenu cow and tree, 17 cm | Amazon | ₹288 | ₹950 | 70% |

- **Amazon check:** in-tab fetch in the logged-in Playwright tab. `#corePriceDisplay .a-price-whole`, M.R.P. from the `#centerCol` text, stock from `#availability` plus `#add-to-cart-button`. Both matched the card price exactly and were in stock.
- **Affiliate:** `?tag=ashoksachdev-21` on `/dp/ASIN` (DesiDime's `desidime01-21` stripped).
- **Images:** 2/2 returned 200 on HEAD.
- **Dedup:** 0 hits for both just before the push.
- **Push:** `201 count 2`, both rows created LIVE. ₹ guard passed. Ids confirmed from the DB by productId.
- **Prod spot-check:** #17817 returns 200.

## Rejects

| Item | Card | PDP | Reason |
|---|---|---|---|
| B0FWCT72YW hair claw clips (6 pc) | ₹185 | ₹189 | Drift |
| B0HHJT758P Add2Cart resistance tube | ₹129 | — | No price, no add-to-cart |
| Flipkart TVSHM58EHYTMJ5QZ TCL P6L 55" 4K TV | ₹27,749 | ₹34,999 (ld+json, InStock) | Drift |
| Flipkart TABHZRUBBKJC4UVJ Apple iPad A16 128 GB | ₹43,650 | ₹49,900 | Drift |
| Hamaramall 2744fe31a4cd dustnshine belt | ₹225 | page shows ₹599/₹999/₹220 | No ld+json, stock unverifiable |
| Hamaramall 82b18d395b1f Jewelryklub set | ₹125 | page shows ₹125 | No ld+json, stock unverifiable |
| Hamaramall cb0bbf7e5287 HAZEL plate | ₹1,979 | page shows ₹1,999 | No ld+json, stock unverifiable |

- All 7 logged to `data/dd-rejected.json` by productId.

## Freshness

- **IndexNow:** `indexnow-ping.mjs` for the 2 new slugs → **HTTP 200**, 5 URLs.
- **Sitemap:** the deals child is the top-100 pinned set, so new deals are `noindex` by design.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 22:31 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.07s, `/blog` 0.56s, `/sitemap.xml` 0.06s, `/feed.xml` 0.08s, `/api/deals` 0.08s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,212 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17818 / 17816 | Expected lag: the external tg-broadcast run picks up the 2 new rows |
| Posts on 11-28 (IST) | 2 (#643, #644) / coverless 0 | OK |
| Unpushed commits | 0 before this report | OK |
| Still open | 11-26 IST had 0 posts (outage gap, history). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
