# TG monitor 2026-12-07a (~01:00 IST)

The scroll loop found 2 single-product posts in SB Loots since 12-06k (12:23 AM and 12:33 AM). Every other new post across groups was a Myntra brand or category sale and was skipped: GAP 70-74% off, Levi's from ₹638, Gear backpacks from ₹149, Street 9, and women's footwear under ₹399.

## New LIVE: 2 (#18484, #18485)

| Store | Item | Price | MRP | Off |
|---|---|---|---|---|
| Myntra (InRDeals) | Timex men's chronograph watch, leather strap (TWEG307SMU01, 39170885) | ₹3,038 | ₹7,995 | 62% |
| Amazon | Fastrack analog men's watch, coloured dial and strap (B09FJL59N4) | ₹1,465 | ₹2,095 (strike, savings 30%) | 30% |

- **Myntra:** ld+json InStock at ₹3,038, and the MRP comes from the page `mrp` field (curl).
- **Amazon:** read in the logged-in tab, with add-to-cart present.
- A dedup check run first found neither id in the DB or the seen list. The bulk push answered 201 with count 2, and both rows are LIVE.

## Freshness and audit

- IndexNow: **HTTP 200 for 5 URLs**.
- Seen list: 6,511 entries.

| Check | Value |
|---|---|
| Prod 6 endpoints | 6/6 200 |
| LIVE / PENDING / EXPIRED | 17,851 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Unpushed commits | 0 before this report |
