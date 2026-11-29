# DESIDIME-INGEST tick: 2026-11-29d (about 06:26 IST)

**Result:** **0 new deals pushed.** Same 7 resolved cards as 11-29c. All 4 already in the DB still match the DB price exactly (re-read via Prisma this tick); the other 3 were rejected within the last 24 hours. No rows were created or changed, so there was nothing to ping on IndexNow.

## Stage 1 (`ingest-desidime.mjs`)

| Step | Count | Note |
|---|---|---|
| Discovered (`/new` + homepage) | 33 | |
| Dropped by JUNK/GROCERY/store filters or as non-product | 26 | |
| Resolved to a single product | 7 | Same set as 11-29c |
| Already in the DB | 4 | |
| Rejected in the last 24h (`dd-rejected`) | 3 | Nykaa cart-discount promo, Saffola Muesli B0CWLP15LD (₹133), KTC gaming monitor B0GDF53VKF (₹12,937) |
| Fresh | 0 | Candidates file empty |

- **Dedup:** done inside the script against the live DB by productId, slug suffix and affiliateUrl, which also catches legacy rows with a null productId.

## Pushed

None.

## LIVE duplicates checked

| id | ASIN | Item | Card | DB | Status | Action |
|---|---|---|---|---|---|---|
| 17840 | B0CLXX8TGF | VFK by Xtrim skipping rope | ₹89 | ₹89 | LIVE | None, matches |
| 16786 | B0FSLDG5Q1 | DSC Rave cricket batting legguard | ₹837 | ₹837 | LIVE | None, matches |
| 12059 | B0D6WB5MSN | Whisper period panty, 12 L-XL | ₹278 | ₹278 | LIVE | None, matches |
| 17742 | B0GP18J4BT | Sanfe GoFresh travel toothbrush | ₹83 | ₹83 | LIVE | None, matches |

Each ASIN maps to exactly one row, so no same-ASIN duplicate pages.

## Rejects

None new. `data/dd-rejected.json` is unchanged at 2,420 keys.

## Freshness

- **IndexNow:** not needed because no rows were created or changed.
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 06:26 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.17s, `/offers` 0.09s, `/blog` 0.49s, `/sitemap.xml` 0.08s, `/feed.xml` 0.09s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,242 / 0 / 0 / 0 | OK. Down 10 from 11-29c because SEO-AUDIT-FIX 11-29 set 10 unavailable top-100 deals to EXPIRED |
| Newest deal / broadcast cursor | #17859 (205 minutes old) / 17859 | OK, caught up. No new source posts overnight; telegram runs at about 06:44 IST and ingest at about 06:53 IST |
| Posts on 11-29 (IST) | 1 / 514 total / coverless 0 | OK, CONTENT-SEO (about 06:39 IST) brings it to 2 |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots (EXPIRED pins replaced by click fills). #2012 broken Flipkart affiliate URL. Top-100 web cache turnover, recheck at SITEMON 07:07 IST. 11-26 IST had 0 posts (history). The deploy script builds web before restarting rd-api. Telegram roster down to about 5 of 13 active groups | Carried |
