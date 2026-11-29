# DESIDIME-INGEST tick: 2026-11-29e (about 08:15–08:32 IST)

**Result:** **3 new deals pushed LIVE** (bulk `201`, count 3) and **2 LIVE duplicates repriced** (PriceHistory rows written). IndexNow returned **HTTP 200 for 8 URLs** (5 slugs + 3 hub URLs).

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count | Note |
|---|---|---|
| Discovered (`/new` + homepage) | 35 | |
| Dropped | 23 | 20 JUNK/GROCERY/non-product, plus the Paytm Play Store link, a Durex sale page and a Pepe Jeans sale page |
| Already in the DB | 4 | Symbol #17842 and Sanfe #17742 match the DB. Bajaj #9135 and Carrot #14065 had drifted, so they were repriced (below) |
| Rejected in the last 24h | 3 | Nykaa cart promo, Saffola B0CWLP15LD, KTC monitor B0GDF53VKF |
| Fresh, verified | 5 | 3 pushed, 2 rejected |

## Pushed (status:live)

| id | Store | Item | Price / MRP | Verify |
|---|---|---|---|---|
| 17860 | Amazon | ECLET 8.5-inch LCD writing board (B0H1J3R8WV) | ₹97 / ₹499 | In-tab PDP: `.a-price-whole` ₹97, in stock, add-to-cart present |
| 17861 | Amazon | Go24 pexpo Bistro steel bottle 1 L, pack of 5 (B0C9TPXL32) | ₹797 / ₹3,294 | In-tab PDP ₹797, in stock. `.a-text-price` read ₹159.31 per count, so the MRP was taken from #centerCol instead |
| 17862 | Myntra | Renee Fearless eyeshadow palette 12g, Smokey (30089766) | ₹134 / ₹499 | ld+json price ₹134, InStock. InRDeals link |

Slugs: `eclet-8-5-inch-digital-doodle-slate-lcd-writing-board-b0h1j3r8wv`, `go24-pexpo-bistro-stainless-steel-water-bottle-1l-pack-of-5-b0c9tpxl32`, `renee-fearless-eyeshadow-palette-12g-smokey-30089766`. Prod returns 200 for the Renee page.

## LIVE duplicates checked

| id | Item | Card | DB before | PDP | Action |
|---|---|---|---|---|---|
| 17842 | Symbol thermal wear | matches | matches | — | None |
| 17742 | Sanfe | matches | matches | — | None |
| 9135 | Bajaj Endure Gracio 25L water heater | ₹8,113 | ₹8,397 / ₹20,630 | ₹8,113 / ₹22,590 | Repriced, title ₹ and 59%→64% updated, PriceHistory written |
| 14065 | Carrot projection flashlight toy | ₹121 | ₹206 / ₹1,999 | ₹121 / ₹1,999 | Repriced, title ₹ and 90%→94% updated, PriceHistory written |

## Rejects

| DesiDime id | Item | Reason |
|---|---|---|
| 2203398 | Eyewearlabs OKNO polarized sunglasses (B09B3DPCNQ) | PDP ₹999 vs card ₹745, only 2 left |
| 2203393 | Gadgetlane earbuds | No ld+json, the Shopify `.js` endpoint returned `local_rate_limited` twice, the title is a cashback offer, and the product is unbranded |

`data/dd-rejected.json` is now 2,422 keys (B09B3DPCNQ added; the Gadgetlane key `c74658dc0a8a` was already there).

## Freshness

- **IndexNow:** `indexnow-ping.mjs` with 5 slugs → **HTTP 200, 8 URLs**.
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 08:32 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.19s, `/offers` 0.10s, `/blog` 0.58s, `/sitemap.xml` 0.08s, `/feed.xml` 0.10s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,245 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17862 (2 minutes old) / 17859 | OK. The 3 rows are from this tick; the external tg-broadcast cron picks them up on its next run |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met. CONTENT-SEO runs at about 12:39 IST |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides) | Carried |
