# DesiDime 2026-12-09k (~21:00 IST)

**Result: 4 new deals pushed LIVE (bulk 201, count 4). IndexNow returned HTTP 200 for 7 urls.**

## Stage 1

- 37 cards discovered; 17 were junk or other-store.
- 16 resolved to a product. 1 was already in the DB (Clapbox, pushed in 12-09j), and 3 were rejected within the last 24h.
- **Script skips:**
  - 3 Hamaramall items (no ld+json).
  - 4 price drifts: Haier 358 L fridge, Acer Aspire, ASUS TUF (all bank-card prices), and Real Techniques sponges on Myntra.

## Pushed (4)

| Store | Item | Price / M.R.P. | How verified |
|---|---|---|---|
| Amazon | American Tourister Riley 15.6" laptop backpack (B0F2484ZTS) | ₹1,199 / ₹2,750 | PDP, add-to-cart present |
| Amazon | Vaseline Sun Protect SPF 30 body lotion 400 ml (B07W7D9NSB) | ₹236 / ₹675 | PDP; M.R.P. from the DesiDime card (PDP strike is per-100 ml), matches -65% |
| Amazon | TIMEX women's analog watch (B07QTBXDFV) | ₹1,480 / ₹3,895 | PDP, add-to-cart present |
| Myntra | JERKYN men colourblocked hoodie (45771261) | ₹477 / ₹1,999 | curl JSON, 5 sizes available; linked through InRDeals |

## Rejected

- **VW 40" QLED TV (B0GXKC3ZXH):** PDP ₹10,699 vs DesiDime ₹9,629, a bank-offer price. Also rejected in IFS 12-09k. Added to the dd-rejected 24h skip.

**Script:** `apps/api/_dd1209k-push.mjs`

## CEO audit

- LIVE count is 18,013 (18,009 + 4).
- New pages return 200.
- Otherwise green per sitemon 12-09u.
