# DESIDIME-INGEST tick: 2026-11-28k (about 20:35 IST)

**Result:** **3 new deals went LIVE** (#17787–#17789: 2 Amazon, 1 Croma through Cuelinks). 5 fresh candidates were rejected (3 for price drift, 2 as grocery). 4 duplicates were already in the DB. IndexNow returned **HTTP 200** for 6 URLs (3 slugs plus 3 hub URLs).

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count |
|---|---|
| Cards discovered | 33 |
| Dropped by JUNK / GROCERY / store filters | 19 (incl. DREAME D20 with an empty URL, Goboult Black Friday sale page) |
| Resolved to a product | 12 |
| Duplicates already in the DB | 4: B0GHFCGYHM Cortina towels ₹142, B0CG18FQTD Vidiem Eva Elite ₹2,444, B0GP18J4BT Sanfe ₹83 (#17742), B0FZH52RFN Livon ₹102 (#1414) |
| Fresh, verified | 8 |

## Pushed

| id | Deal | Store | Price | MRP | Off |
|---|---|---|---|---|---|
| 17787 | Arto reusable slime gel putty cleaner | Amazon | ₹174 | ₹499 | 65% |
| 17788 | HP CS10 wireless keyboard and mouse combo | Amazon | ₹949 | ₹1,999 | 53% |
| 17789 | Croma 2000 W 300 ml steam iron (self clean, aqua blue) | Croma | ₹1,799 | ₹2,200 | 18% |

- **Amazon check:** in-tab fetch in the logged-in Playwright tab. `#corePriceDisplay .a-price-whole`, M.R.P. from `#centerCol`, `#availability` plus `#add-to-cart-button`. Both matched the card exactly and were in stock.
- **Croma check:** Croma serves no ld+json to curl and its pricing API returns Akamai 403, so the PDP was read in a Playwright tab: `#pdp-product-price` ₹1,799.00, `#old-price` ₹2,200.00, no out-of-stock text, buy/cart present.
- **Affiliate:** Amazon `?tag=ashoksachdev-21`; Croma via Cuelinks `linksredirect.com/?cid=527`.
- **Dedup:** productId, slug suffix and affiliateUrl check found 0 hits for all 3 (covers null-pid legacy rows).
- **Push:** `201 count 3`, all 3 rows LIVE. ₹ guard passed. Images 3/3 returned 200 on HEAD.
- **Prod spot-check:** #17789 returns 200.

## Rejects

| Item | Card | PDP | Reason |
|---|---|---|---|
| Cuisinart DCB-10 cold brew B073S5JHRV | ₹15,457 | ₹15,934 | Drift |
| KTC 24" 240 Hz monitor B0GDF53VKF | ₹12,937 | ₹13,999 | Drift; card price needs a bank offer |
| Croma DREAME Gleam hair dryer (Croma 315854) | ₹4,859 | ₹5,399 | Drift |
| Digihaat VFPL walnuts 250 g | ₹545 | — | GROCERY (dry fruit) |
| Digihaat Kishmish 150 g | ₹220 | — | GROCERY (dry fruit) |

Added to `data/dd-rejected.json` with `Date.now()` (not committed).

## Freshness

- **IndexNow:** `indexnow-ping.mjs` for the 3 slugs → **HTTP 200**, 6 URLs.
- **Sitemap:** deals child is the top-100 pinned set, so new deals are `noindex` by design.
- **llms.txt:** generated per request from `getDeals()`.

## CEO audit (about 20:35 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.22s, `/offers` 0.10s, `/blog` 0.56s, `/sitemap.xml` 0.08s, `/feed.xml` 0.07s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,183 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17789 / 17786 | Expected lag: the external tg-broadcast run picks up the 3 new rows |
| Posts on 11-28 (IST) | 2 (#643, #644) / coverless 0 | OK |
| Unpushed commits | 0 before this report | OK |
| Still open | 11-26 IST had 0 posts (outage gap, history). Deploy script builds web before restarting rd-api. Telegram roster down to about 5 of 13 active groups | Carried |
