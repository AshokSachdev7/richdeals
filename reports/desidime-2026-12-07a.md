# DesiDime 2026-12-07a (~01:00 IST)

**Result: 5 new LIVE deals (#18479 to #18483), all Myntra via InRDeals. 1 rejected. IndexNow HTTP 200 for 8 URLs.**

Stage 1: 33 cards found, 10 resolved to a product, 0 already in the DB, 4 rejects from the last 24 hours, **6 fresh**.

| Myntra id | Item | Price | MRP | Off |
|---|---|---|---|---|
| 32713027 | QUIERO women floral V-neck empire top | ₹445 | ₹2,155 | 79% |
| 36653402 | Sangria embroidered ready-to-wear lehenga, blouse and dupatta | ₹1,592 | ₹9,299 | 83% |
| 37989826 | Sangria girls printed flared lehenga choli with dupatta | ₹645 | ₹2,499 | 74% |
| 41145637 | KALINI girls printed ready-to-wear lehenga set | ₹645 | ₹2,499 | 74% |
| 34724712 | All About You pure georgette saree, embroidered blouse | ₹929 | ₹3,999 | 77% |

- **Price:** verified by stage-1 `productLd()` (ld+json within ±₹1, InStock).
- **MRP:** confirmed from the page's `mrp` field next to `discountedPrice` (curl). Node `fetch` got a different body for Myntra, so use curl for this check.
- **Affiliate:** InRDeals. Images are from myntassets, and all 5 returned 200.
- **Push:** the bulk API answered 201 with count 5, and all rows are LIVE. A dedup check run first found 0 existing rows.

**Rejected:** KareIn adult underpads on Flipkart (DPRFUYECJMQA6HSE). The card shows a Flipkart Minutes price (₹180). The key was added to `dd-rejected.json`.

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints | 6/6 200 |
| LIVE / PENDING / EXPIRED | 17,849 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
