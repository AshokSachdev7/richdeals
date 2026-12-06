# TG monitor 2026-12-06d (~17:30 IST)

New posts since tick 12-06b/c:

- **SB Loots:** used the scroll loop ([[tg-scroll-to-newest]]). New single-link posts at 04:22 PM and 04:43 PM, plus a two-product post: boAt Airdopes Plus 222 and iBall IEM.
- **CoolzTricks and Dealdost:** the same Makhana 1kg post.
- **ONLINE SHOPPING DEALS:** Shoetopia sneakers via wishlink, which resolves to Myntra.
- **Dealzone, Rogerkart and the rest:** nothing new, or only category posts.

## New LIVE: 3 (#18442 to #18444)

| # | Store | Item | Price | MRP | Off |
|---|---|---|---|---|---|
| 18442 to 18444 | Amazon | Himalaya Oil Clear lemon face wash 150ml | ₹121 | ₹279 | 57% |
| | Amazon | iBall Trumpet ie30 IEM earphones | ₹799 | ₹1,999 | 60% |
| | Myntra (InRDeals) | Shoetopia women colourblocked suede sneakers | ₹414 | ₹2,499 | 83% |

- **Amazon:** read in the logged-in tab (price, add-to-cart, M.R.P. line).
- **Myntra:** ld+json InStock at ₹414; MRP from `mrp` tied to the product price.
- The bulk push answered 201 with count 3. All rows are LIVE and all images returned 200.

## Reposts: repriced, with PriceHistory rows

| # | Item | Change |
|---|---|---|
| 2101 | Tata Tea Gold 1kg (B00GLDJ9WA) | ₹395 → ₹434, 20% off ₹540 |
| 5778 | boAt Airdopes Plus 222 (B0GXBG2MNF) | ₹899 → ₹799, 68% off ₹2,499 |

## Skipped

- **Marwar Bites Makhana 1kg (B0HSYHLMXZ):** ₹699, but the PDP shows no MRP or strike price, so there is no verifiable discount. It is also a snack.

## Freshness

- IndexNow: **HTTP 200 for 8 URLs**.
- Seen list: 5 ids added, 6,472 total.

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints plus the new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,812 / 0 / 482 |
| LIVE null price / null image | 0 / 0 |
| Broadcast cursor vs DB max | 18405 vs 18444. It advances about 5 per run of the external cron (18400 → 18405 in about 35 min), so the 39-deal backlog from today's ingests will take a few hours to drain. That is throughput, not rot |
| Unpushed commits | 0 before this report |
