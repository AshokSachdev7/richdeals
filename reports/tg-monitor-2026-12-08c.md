# TG monitor 2026-12-08c (~02:00 IST)

**Result: 1 new deal pushed LIVE (#18572, bulk count 1). IndexNow returned HTTP 200 for 4 urls.**

| Group / time | Deal | Store | Price / MRP | How it was verified |
|---|---|---|---|---|
| Dealzone 00:58 (myntr.it/2ykxjSZ) | GAP men's graphic printed polo-collar cotton T-shirt (37459262) | Myntra → InRDeals | ₹702 / ₹2,342 (70%) | Rendered PDP: `.pdp-price` ₹702, sizes XS–XL available. It was checked against the DB before the push (0 hits) |

Myntra also shows a "Best Price ₹491", but no named coupon appears on the page, so the copy says it depends on account offers and makes no coupon claim.

The SB Loots Roadster post was already handled in 12-08b, and the other 11 groups have nothing new. All links are now in `tg-multi-seen.json` (6,592 entries).

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints | 6/6 200 |
| LIVE / PENDING / EXPIRED | 17,938 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Newest deal | #18572, 0 min |
| Posts | 533, 0 coverless, 0 without SEO fields. 12-08 IST = 2 |
| tg-broadcast cursor | 18571 against DB max 18572. The external cron catches up on its own |
| Unpushed commits | 0 before this report |
