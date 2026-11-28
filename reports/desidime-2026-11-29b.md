# DESIDIME-INGEST tick: 2026-11-29b (about 02:27 IST)

**Result:** **0 new deals pushed, 0 repriced.** Stage 1 found 1 fresh candidate, a Nykaa cart-discount promo. It was rejected because the page has no ld+json (so the price can't be verified) and the ₹60 card price depends on a new-user cart offer plus a payment-method promo, so it is not the shelf price. All 4 duplicates matched their DB prices. No rows changed, so there was nothing to ping on IndexNow.

## Stage 1

| Step | Count | Note |
|---|---|---|
| Discovered (`/new` + homepage cards) | 34 | |
| Dropped by the JUNK / GROCERY / store filters | 26 | |
| Dropped as non-product | 1 | GAP card resolved to a `/s?k=Gap` search page |
| Resolved to a single product | 7 | |
| Already in the DB | 4 | All within ±₹1 of the DB price (below) |
| Rejected in the last 24h (`dd-rejected`) | 2 | B0CWLP15LD Saffola Muesli ₹133, B0GDF53VKF KTC monitor ₹12,937 |
| Fresh | 1 | Nykaa 2203374, rejected |

- **Dedup:** done inside the script against the live DB by productId, slug suffix and affiliateUrl, which also catches legacy rows with a null productId.

## Pushed

None.

## LIVE duplicates checked

| id | ASIN | Item | Card | DB | Action |
|---|---|---|---|---|---|
| 17840 | B0CLXX8TGF | VFK skipping rope | ₹89 | ₹89 | Matches |
| 16786 | B0FSLDG5Q1 | DSC Rave legguard | ₹837 | ₹837 | Matches |
| 12059 | B0D6WB5MSN | Whisper period panty | ₹278 | ₹278 | Matches |
| 17742 | B0GP18J4BT | Sanfe toothbrush | ₹83 | ₹83 | Matches |

All 4 prices were set or verified on the PDP in earlier ticks today (11-28/29 IST), so they were not re-read.

## Rejects

| Store / id | Item | Card | Verify | Reason |
|---|---|---|---|---|
| Nykaa 2203374 | "Nykaa Extra 40% discount on Cart (For New User + Slice Spark)", resolved to Fiama shower gel, blackcurrant & bearberry (`/p/2708129`) | ₹60, MRP ₹100 | `no-ld-json` | The price can't be verified because the page has no ld+json. The title is a cart-level new-user + Slice Spark payment promo, so ₹60 isn't the shelf price |

Logged in `data/dd-rejected.json` (2,419 keys).

## Freshness

- **IndexNow:** not needed because no rows were created or changed.
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`, so there is nothing to refresh.

## CEO audit (about 02:27 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.17s, `/offers` 0.09s, `/blog` 0.59s, `/sitemap.xml` 0.06s, `/feed.xml` 0.09s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price or image | 17,250 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17857 / 17857 | OK, caught up |
| Posts on 11-29 (IST) | 1 / 514 total / coverless 0 | OK, the next CONTENT-SEO run (about 06:39 IST) brings it to 2 |
| Unpushed commits | 0 before this report | OK |
| Still open | 11-26 IST had 0 posts (outage gap, history). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
