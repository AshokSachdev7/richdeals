# DesiDime 2026-12-07k (~20:50 IST)

**Result: 2 new LIVE deals (#18537–#18538, bulk count 2). IndexNow returned HTTP 200 for 5 urls.**

- **Stage 1:** 37 cards, 21 resolved to a product, 2 already in the DB, 5 rejected within the last 24 hours, 14 fresh.
- **Skipped by stage 1:** Hamaramall, Shopclues and Instamart items (no ld+json), Spotzero mop (out of stock), Chef's Basket pasta (grocery).
- **Dedup:** checked against the DB as its own step before building the push (0 hits).

| Item | Store | Card | Verified | Outcome |
|---|---|---|---|---|
| Jio QWERTY F20A, black (MOBHSDWYJUWHYVYR) | Flipkart | ₹3,999 | In-tab ld+json 3999 InStock, MRP ₹4,999 (20%) | **NEW** |
| TUMI 19 Degree Minaudiere (tumi.in) | Tumi → Cuelinks | ₹84,000 | ld+json 84000 InStock. The page's `marked` field gives MRP ₹1,20,000 (30%). The store row `tumi` already exists | **NEW** |
| Samsung 65" Crystal UHD UE85A (B0GZKCC5TZ) | Amazon | ₹54,740 | No buy box: no price, no add-to-cart | Rejected |
| Haier 215L 5-star fridge (RFRHQNJQCKPHQVTJ) | Flipkart | ₹19,812 | ld+json **₹21,500** (the card price was a bank-offer price) | Rejected |
| GREEN SOUL Zodiac Lite chair (OSCHFGZU9RK3YYTF) | Flipkart | ₹4,516 | ld+json **₹6,290** (the card price was a bank-offer price) | Rejected |
| Acer Aspire 3, Celeron N4500 8/256 (COMHRHFHGHWRFGTD) | Flipkart | ₹30,472 | Not checked | Rejected on value: about ₹30k for a Celeron is not a deal |

All 4 rejects were added to `dd-rejected.json`.

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints + a new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,904 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Newest deal | #18538, 0 min |
| Posts | 531, 0 coverless, 0 without SEO fields. 12-07 IST = 3 |
| tg-broadcast cursor | 18536 against DB max 18538. The external cron catches up on its own |
| Unpushed commits | 0 before this report |
