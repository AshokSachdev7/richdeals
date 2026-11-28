# DESIDIME-INGEST tick: 2026-11-29a (about 00:29 IST)

**Result:** **0 new deals.** **2 stale LIVE duplicates were repriced** (#12059 Whisper period panty 12-pack, ₹292 → ₹278; #16786 DSC Rave youth legguard, ₹997 → ₹837), each with a PriceHistory row. The 2 fresh candidates were rejected for price drift on the PDP. IndexNow returned **HTTP 200** for 5 URLs (2 slugs plus 3 hub URLs).

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count |
|---|---|
| Discovered (`/new` + homepage) | 34 |
| Dropped (JUNK / GROCERY / other) | 26 |
| Dropped (non-product: Amazon FunZone `/b?node=14351766031`) | 1 |
| Resolved to a product | 7 |
| Already in the DB | 4 |
| Rejected in the last 24h (B0GDF53VKF KTC monitor ₹12,937) | 1 |
| Fresh | 2 |

- **Dedup:** productId against the live DB, plus slug suffix and affiliateUrl for legacy rows with a null pid. Duplicates: #17840 B0CLXX8TGF ₹89 and #17742 B0GP18J4BT ₹83 matched the card; #12059 B0D6WB5MSN and #16786 B0FSLDG5Q1 were stale and were re-read on the PDP.

## Pushed

None.

## LIVE duplicates repriced

| id | Item | Old | New | MRP | Off |
|---|---|---|---|---|---|
| 12059 | Whisper Bindazzz Night period panty, L-XL, pack of 12 (B0D6WB5MSN) | ₹292 | ₹278 | ₹650 | 57% |
| 16786 | DSC Rave cricket batting legguard, Youth, Left Hand (B0FSLDG5Q1) | ₹997 | ₹837 | ₹2,599 | 68% |

- **Amazon check:** in-tab fetch in the logged-in Playwright tab. `#corePriceDisplay .a-price-whole`, M.R.P. from the `#centerCol` text, stock from `#availability` plus `#add-to-cart-button`. Both in stock with add-to-cart and equal to the card price.
- **How:** `prisma.deal.update` (price, mrp, discountPct, title, description, howTo) plus a `PriceHistory` row each. The ₹ guard passed. Slugs and images were unchanged. #12059's old rating line (748 ratings) was dropped rather than carried forward unverified.
- **Prod:** #12059's page returns 200 and its Offer price reads 278.

## Rejects

| ASIN | Item | Card | PDP | Reason |
|---|---|---|---|---|
| B0CWLP15LD | Saffola Muesli Kesar Crunch 700 g | ₹133 | ₹266 (M.R.P. ₹400) | Drift |
| B0DX7CG4CW | Havells Nucleus Slim gas stove | ₹6,067 | ₹6,741 (M.R.P. ₹10,995) | Drift (ratio 0.90, likely a coupon or bank-offer price) |

- Both logged to `data/dd-rejected.json` by productId.

## Freshness

- **IndexNow:** `indexnow-ping.mjs` for the 2 repriced slugs → **HTTP 200**, 5 URLs.
- **Sitemap:** the deals child is the top-100 pinned set, so non-pinned deals are `noindex` by design.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 00:29 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.17s, `/offers` 0.07s, `/blog` 0.55s, `/sitemap.xml` 0.08s, `/feed.xml` 0.09s, `/api/deals` 0.08s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,236 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17842 / 17842 | OK |
| Posts on 11-29 (IST) | 0, 29 minutes into the day | Not rot yet: CONTENT-SEO runs at about 00:39 IST |
| Unpushed commits | 0 before this report | OK |
| Still open | 11-26 IST had 0 posts (outage gap, history). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
