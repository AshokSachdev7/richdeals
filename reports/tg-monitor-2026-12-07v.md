# TG monitor 2026-12-07v (~22:00 IST)

**Result: 2 new deals pushed LIVE (#18539–#18540, bulk count 2). IndexNow returned HTTP 200 for 5 urls.**

Both were checked against the DB before the push (0 hits).

| Group / time | Deal | Store | Price / MRP | How it was verified |
|---|---|---|---|---|
| SB Loots 21:47 (amazn.lt/mdmmLcbu) | ACTIVA "Amazon" 10L storage water heater, 3kW, 5-star (B0BP7MWTJL) | Amazon | ₹2,999 / ₹6,490 (54%) | Logged-in tab: `.a-price-whole` 2,999, −54%, In stock, add-to-cart present |
| ONLINE SHOPPING DEALS 21:41 (wishlink) | Bombay Shaving Company all-in-one beard trimmer (15356852) | Myntra → InRDeals | ₹699 / ₹1,999 (65%) | Rendered PDP: `.pdp-price` ₹699, in stock |

## Skipped

- **Dealzone, US Polo jackets "upto 63%":** category post.
- **CoolzTricks and Dealdost, "soap for men pack of 2 at ₹99" (4 amzn.to links):** low-ticket FMCG; the coupon is applied at checkout.
- **OMG LOOTDEALS, Flipkart link with a weight-gain pitch:** health-claim supplement promotion.

All handled links are now in `tg-multi-seen.json` (6,573 entries).

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints | 6/6 200 |
| LIVE / PENDING / EXPIRED | 17,906 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Newest deal | #18540, 0 min |
| Posts | 531, 0 coverless, 0 without SEO fields. 12-07 IST = 3 |
| tg-broadcast cursor | 18538 against DB max 18540. The external cron catches up on its own |
| Unpushed commits | 0 before this report |
