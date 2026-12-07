# DesiDime 2026-12-08a (~00:50 IST)

**Result: 4 new LIVE deals (#18568–#18571, bulk count 4). IndexNow returned HTTP 200 for 7 urls.**

- **Stage 1:** 34 cards, 16 resolved to a product, 3 already in the DB, 6 rejected within the last 24 hours, 7 fresh.
- **Already in the DB:** Google 45W charger and Greatwell mattress (both from ifs 12-08a), Lizol.
- **Skipped by stage 1:** The Man Company sale page and NAFED masoor (no ld+json).
- **Dedup:** all 5 candidates were checked against the DB before the push (0 hits).

| Item | Store | Card | Verified | Outcome |
|---|---|---|---|---|
| Woodland men's OGC 6612124 casual shoes (B0GYDHFB9Z) | Amazon | ₹1,809 | ₹1,809 / ₹4,595 / −61%, In stock, add-to-cart present | **NEW** |
| Beetel Volte PB10 10000mAh 22.5W power bank (B0GHLGW1NN) | Amazon | ₹599 | ₹599 / ₹3,999 / −85%, add-to-cart present | **NEW.** Copy flags the inflated MRP |
| Portronics Konnect X 60W C-to-C 2m braided cable (B0CV48C7S3) | Amazon | ₹202 | ₹202 / ₹999 / −80%, add-to-cart present | **NEW** |
| ZEBRONICS Vita Bar 201 30W speaker (ACCH8MTZWEYK7B7U) | Flipkart | ₹699 | In-tab ld+json 699 InStock, MRP ₹2,799 | **NEW.** Copy notes its 3.3★ rating from about 100 buyers |
| F1 RC car (B0GHYZT6J5) | Amazon | ₹531 | PDP **₹571** | Rejected, added to `dd-rejected.json` |

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints | 6/6 200 |
| LIVE / PENDING / EXPIRED | 17,937 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Newest deal | #18571, 0 min |
| Posts | 533, 0 coverless, 0 without SEO fields. 12-08 IST = 2 |
| tg-broadcast cursor | 18565 against DB max 18571, catching up |
| Unpushed commits | 0 before this report |
