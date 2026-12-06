# TG monitor 2026-12-06g (~20:40 IST)

New posts since 12-06f:

- **SB Loots:** 07:03 PM to 08:25 PM. 3 single BUY links, a 3-link Cadlec heater post, a 2-link Halonix heater post and 1 Flipkart BUY. The Fort Collins, H&M, Red Tape and S F Jeans posts are category or search links, so they were skipped.
- **CoolzTricks:** BUYMZ miniature brushes.
- **ONLINE SHOPPING DEALS:** American Tourister backpack via wishlink, which resolves to Flipkart.
- **Dealdost:** Bajaj Shakti cooker combo.
- **Dealzone:** a kitchen hub, skipped.

## New LIVE: 8 (#18455 to #18462)

| Store | Item | Price | MRP | Off |
|---|---|---|---|---|
| Amazon | Eden artificial mini plants in ceramic pots (set of 3) | ₹149 | ₹1,000 | 85% |
| Amazon | BSB HOME micromink sherpa winter blanket | ₹1,399 | ₹3,999 | 65% |
| Amazon | Halonix Jasper 800W quartz heater | ₹1,152 | ₹1,999 | 42% |
| Amazon | Halonix 2000W fan heater | ₹1,699 | ₹3,499 | 51% |
| Amazon | Miniature fine-tip paint brushes (6) | ₹111 | ₹599 | 81% |
| Flipkart | Pigeon Favourite gift non-stick cookware set | ₹1,449 | ₹3,495 | 59% |
| Flipkart | Bajaj New Shakti inner-lid cooker combo (2 L, 3 L, 5 L) | ₹2,049 | ₹3,815 | 46% |
| Flipkart | American Tourister New Bounce 27 L backpack | ₹486 | ₹2,470 | 80% |

- **Amazon:** read in the logged-in tab (price, add-to-cart, M.R.P. line).
- **Flipkart:** in-tab ld+json price, visible ₹ text and InStock. The canonical `/p/itm…` path is used for `affid`. The backpack's pid (BKPH3ZYHRHCJWZM2) came from the page; the wishlink carried none.
- **Bajaj cooker:** the post said ₹1,899, but the live price is ₹2,049 ("Buy at ₹1,844" only with an offer). It was published at the verified ₹2,049.
- Before the push, all 8 pids were checked and none was in the DB, so no slug was overwritten. The bulk push answered 201 with count 8, and all rows are LIVE.

## Reposts

- #3825 HP K120 keyboard: ₹615 → ₹459 (65% off ₹1,299), with a PriceHistory row.
- #18154 and #18173 Cadlec HeatPrime and HeaterX at ₹899: same price, PriceHistory row only.

## Rejected

- **Cadlec HeatCore quartz (B0HCPSP3TR):** no add-to-cart.

## Freshness and audit

- IndexNow: **HTTP 200 for 14 URLs**.
- Seen list: 12 ids added, 6,494 total.
- The full audit follows in sitemon 12-06f after the IFS tick.
