# DESIDIME-INGEST tick: 2026-11-29c (about 04:27 IST)

**Result:** **0 new deals pushed.** The sweep found no fresh single-product cards. All 4 cards already in the DB match the DB price exactly, and the other 3 were rejected within the last 24 hours. No rows were created or changed, so there was nothing to ping on IndexNow.

## Stage 1 (`ingest-desidime.mjs`)

| Step | Count | Note |
|---|---|---|
| Discovered (`/new` + homepage) | 33 | |
| Dropped by JUNK/GROCERY/store filters or as non-product | 26 | |
| Resolved to a single product | 7 | |
| Already in the DB | 4 | |
| Rejected in the last 24h (`dd-rejected`) | 3 | Nykaa cart-discount promo, Saffola Muesli B0CWLP15LD, KTC gaming monitor B0GDF53VKF |
| Fresh | 0 | |

- **Dedup:** done inside the script against the live DB by productId, slug suffix and affiliateUrl, which also catches legacy rows with a null productId.

## Pushed

None.

## LIVE duplicates checked

| id | ASIN | Item | Card | DB | Action |
|---|---|---|---|---|---|
| 17840 | B0CLXX8TGF | VFK by Xtrim skipping rope | ₹89 | ₹89 | None, matches |
| 16786 | B0FSLDG5Q1 | DSC Rave cricket batting legguard | ₹837 | ₹837 | None, matches |
| 12059 | B0D6WB5MSN | Whisper period panty, 12 L-XL | ₹278 | ₹278 | None, matches |
| 17742 | B0GP18J4BT | Sanfe GoFresh travel toothbrush | ₹83 | ₹83 | None, matches |

## Rejects

None new. `data/dd-rejected.json` is unchanged at 2,420 keys.

## Freshness

- **IndexNow:** not needed because no rows were created or changed.
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 04:27 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.22s, `/offers` 0.11s, `/blog` 0.60s, `/sitemap.xml` 0.11s, `/feed.xml` 0.07s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,252 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17859 (86 minutes old) / 17859 | OK, caught up. telegram runs at about 04:44 IST and ingest at about 04:53 IST |
| Posts on 11-29 (IST) | 1 / 514 total / coverless 0 | OK, the next CONTENT-SEO run (about 06:39 IST) brings it to 2 |
| Unpushed commits | 0 before this report | OK |
| Still open | 11-26 IST had 0 posts (outage gap, history). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
