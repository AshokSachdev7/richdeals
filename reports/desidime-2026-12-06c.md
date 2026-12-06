# DesiDime 2026-12-06c (~20:55 IST)

**Result: 1 new LIVE deal (#18464), 6 rejected. IndexNow HTTP 200 (21 URLs, a batch shared with the MRP-audit fixes).**

## Stage 1

- 35 cards found; 14 resolved to a product.
- 4 were already in the DB: Halonix 2000W, Halonix Jasper, Bosch 335L, and the Indian Garage Co jacket.
- 3 were rejects from the last 24 hours.
- 7 fresh.

| Store | Item | Card | Outcome |
|---|---|---|---|
| Amazon | Cortina hanging travel toiletry bag (B0CTZVNH46) | ₹399 | **LIVE #18464.** PDP ₹399, buy-box strike ₹949, Amazon's own savings 58%, add-to-cart present |
| Flipkart | BOLTT ACE 5G, another listing pid (MOBHPP59AYBJSFWF) | ₹12,499 | Rejected. The card is an Axis-card price; live is ₹14,499 (see tg-monitor 12-06f) |
| Hamaramall | Gel heating pad | ₹199 | Rejected: no ld+json |
| Digihaat | Oximeter, ashwagandha, tic-tac-toe, resistance bands | ₹150 to ₹349 | Rejected: no ld+json |

- The Cortina MRP was taken from the **buy-box strike plus the savings-% cross-check**, not the page-wide M.R.P. regex (see sitemon 12-06f).
- All 6 reject keys were set in `dd-rejected.json` (24-hour skip).

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints plus the new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,832 / 0 / 482 |
| LIVE null price / null image | 0 / 0 |
| Broadcast cursor vs DB max | 18464 / 18464 |
