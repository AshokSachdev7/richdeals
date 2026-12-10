# DesiDime 2026-12-10e (~08:55 IST)

**Result: 2 new deals pushed LIVE (bulk 201, count 2) and 1 live row repriced. IndexNow returned HTTP 200 for 6 urls.**

## Stage 1

- 34 cards discovered; 24 were junk or other-store.
- 10 resolved to a product. 3 were already in the DB, 4 were rejected within the last 24h, and 3 were fresh.

## Pushed (2)

| Store | Item | Price / M.R.P. | Verified |
|---|---|---|---|
| Amazon | Colors Queen Nail Trend glossy nail paint ×3 + remover wipes (B0F9TG575W) | ₹232 / ₹776 (70%) | PDP, add-to-cart present, 3.5★ |
| Myntra | Plimsoll hair root touch-up powder stick, black (36450340) | ₹99 / ₹699 (86%) | curl JSON, available; InRDeals |

**Cross-source note:** the Colors Queen card was "thumb unmatched" in IFS 12-10e. DesiDime's Buy Now resolved it to the exact ASIN, which shows the two sources fill each other's gaps.

## Repriced (dedup hit, re-verified, PriceHistory row written)

- **#17504 Boldfit bicycle foot pump with gauge (B0G43WXXRC):** ₹481 → **₹299** / ₹1,499 (80%).

## Rejected

- **Phomemo P15 label maker (B0DK1R6VP5):** PDP ₹9,116 vs DesiDime ₹8,205. Added to the dd-rejected 24h skip.

**Dedup hits needing no action:** Wildcraft Wiki Champ (pushed IFS 12-10e at ₹585, same price) and STRIFF ×20 (pushed DesiDime 12-10b).

## Scripts

- `apps/api/_dd1210e-push.mjs`
- `apps/api/_dd1210e-reprice.cjs` (built with a node string replace, per the 12-10b sed-trap note)

## CEO audit

- LIVE count is 18,047.
- New pages return 2/2 200.
- 12-10 at 2 posts.
- Green per sitemon 12-10i.
