# DesiDime 2026-12-10b (~02:55 IST)

**Result: 1 new deal pushed LIVE (bulk 201, count 1) and 2 dead LIVE rows expired. IndexNow returned HTTP 200 for 6 urls.**

## Stage 1

- 35 cards discovered.
- 11 resolved to a product. 3 were already in the DB, and 4 were rejected within the last 24h.
- **Script skips:**
  - fabIndia kurta on Myntra (price drift).
  - Dyson V8 on Flipkart (price drift; the "LOWEST" tag is a card-offer price).
  - Hammer Aura on Reliance Digital (no ld+json).

## Pushed (1)

| Item | Price / M.R.P. | Verified |
|---|---|---|
| STRIFF spiral cable protector ×20 (B0CJCDB66J) | ₹99 / ₹499 (80%) | PDP, add-to-cart present, 4.1★ from 10,432 ratings |

## Dedup hits re-verified (memory dup-repost-reverify-price)

| Row | DB | PDP (rendered in the tab) | Action |
|---|---|---|---|
| #2460 Durafit Dash Lite 2.5HP BLDC walkpad (B09QCZZFQF) | LIVE ₹8,499 | `#availability` "Currently unavailable", `#outOfStock`, no add-to-cart | **EXPIRED** |
| #16484 Ant Trigger 20 38W car charger (B0DXL6WX56) | LIVE ₹199 | Same: currently unavailable, no add-to-cart | **EXPIRED** |
| B0BFR4T11K aroma diffuser | LIVE ₹999 (pushed DesiDime 12-10a) | Same price 2h ago | No change |

DesiDime still listed both dead items at ₹6,749 and ₹99, so the cards are stale. The fetched PDP HTML showed no buy box, and a full page render confirmed both are unavailable. This is the reliable `#availability` + add-to-cart check, not the twister-JSON false positive (memory amazon-unavailable-json-false-positive).

Both pages stay up with the EXPIRED banner, per the never-404 rule, and drop out of the sitemap and to noindex. Both expired slugs were included in the IndexNow ping so crawlers see the status change.

**Script:** `apps/api/_dd1210b-push.mjs`

## CEO audit

| Check | Value |
|---|---|
| LIVE / EXPIRED | 18,042 / 492 (+1 −2 / +2) |
| New page | 200 |
| Prod | Green per sitemon 12-10c |
