# DesiDime 2026-12-10a (~00:55 IST)

**Result: 2 new deals pushed LIVE (bulk 201, count 2). IndexNow returned HTTP 200 for 5 urls.**

## Stage 1

- 33 cards discovered.
- 16 resolved to a product. 1 was already in the DB, and 2 were rejected within the last 24h.
- **Script skips (no ld+json):**
  - JioMart ×4: Centrum, Durex, MamyPoko, Perfora.
  - Croma ×3: ASUS Vivobook, Croma 6.5 kg washer, Godrej 1.5 T AC.
- **Script skips (price drift):** boAt Aavante 2400 Pro and MOTOROLA AmphisoundX on Flipkart.

## Pushed (2)

| Item | Price / M.R.P. | Verified |
|---|---|---|
| Electric aroma diffuser 300 ml with remote (B0BFR4T11K) | ₹999 / ₹1,999 (50%) | PDP, add-to-cart present, 4.2★ from 2,263 ratings |
| Lifelong 1.5 L 1350W kettle (B0DXPBF3LD) | ₹741 / ₹2,199 (66%) | PDP, add-to-cart present, 3.8★. DesiDime had no M.R.P.; the PDP strike was used |

## Rejected (added to the dd-rejected 24h skip)

- **Skybags Bussin 42 L (B0FDR66SVV):** PDP ₹2,299 vs DesiDime ₹999, far beyond any coupon.
- **Sony ULT Field 3 (B0DYBNC4SG):** no buy box on the PDP (no price, no add-to-cart), so it is unverifiable.

**Script:** `apps/api/_dd1210a-push.mjs`

## CEO audit

- LIVE count is 18,035.
- New pages return 2/2 200.
- 12-10 has 2 posts.
- Green per sitemon 12-10a.
