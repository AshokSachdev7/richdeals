# DesiDime 2026-12-10f (~10:55 IST)

**Result: 1 new deal pushed LIVE (bulk 201, count 1) and 1 live row repriced. IndexNow returned HTTP 200 for 5 urls.**

## Stage 1

- 33 cards discovered; 24 were junk or other-store.
- 7 resolved to a product. 1 was already in the DB, 2 were rejected within the last 24h, and 4 were fresh.
- **Script skips (price drift):**
  - HAVELLS Prolife Brio air fryer and Samsung Galaxy Book4 Edge on Flipkart (bank-offer prices).
  - Instamart soft drinks (grocery).

## Pushed (1)

| Item | Price / M.R.P. | Verified |
|---|---|---|
| Fridge storage box 1200 ml (B0H337G2YQ) | ₹69 / ₹199 (65%) | PDP, add-to-cart present, 3.3★ from 46 |

## Repriced (dedup hit, PriceHistory written)

- **#4961 Lifelong all-in-one trimmer kit (B0CGM2H1FK):** ₹799 → **₹769** / ₹3,999 (81%). Add-to-cart present, 4.0★ from 20.5k ratings.

**Scripts:** `apps/api/_dd1210f-push.mjs`, `apps/api/_dd1210f-reprice.cjs`

## CEO audit

- LIVE count is 18,051.
- The new page returns 200.
- 12-10 at 2 posts.
