# TG monitor 2026-12-06i (~22:00 IST)

New posts since 12-06h:

- **SB Loots:** 08:57 PM to 09:30 PM. 1 Amazon and 2 Flipkart BUY links. The Myntra Skechers and Pantaloons posts are category links, so they were skipped.
- **Dealdost:** Cello Midas casserole set.
- **CoolzTricks:** Bosch 368L fridge. The ₹28,364 needs an SBI card offer.
- **ONLINE SHOPPING DEALS:** Locomotive shirt via wishlink, which resolves to Myntra.

## New LIVE: 4 (#18468 to #18471)

| Store | Item | Price | MRP | Off |
|---|---|---|---|---|
| Flipkart | dutchdream women's top and palazzo co-ord set | ₹1,006 | ₹1,999 | 50% |
| Flipkart | Plutonic Designs ceramic cups, pack of 12 (about ₹18.50 each) | ₹222 | ₹999 | 78% |
| Flipkart | Cello Midas thermoware casserole set, 3 pieces | ₹699 | ₹1,692 | 59% |
| Myntra (InRDeals) | LOCOMOTIVE men's checked relaxed-fit shirt | ₹349 | ₹3,499 | 90% |

- **Flipkart:** in-tab ld+json price, visible ₹ text and InStock. Canonical `/p/itm…` with `affid`.
- **Myntra:** ld+json InStock at ₹349. MRP ₹3,499 from the page's `mrp` field, which matches its "(90% OFF)" label.
- The bulk push answered 201 with count 4. All rows are LIVE.

## Reposts

| # | Item | Change |
|---|---|---|
| 352 | Everyuth aloe and cucumber gel, pack of 3 (B0CCJC1YNL) | ₹202 → ₹193. Buy-box strike ₹450, savings 57%. PriceHistory row written |
| 15689 | Bosch 368L fridge (B0GPQR66B7) | ₹41,989, same price (strike ₹73,590, 43%). PriceHistory row only. The post's ₹28,364 is an SBI-card price |

## Freshness and audit

- IndexNow: **HTTP 200 for 9 URLs**.
- Seen list: 4 ids added, 6,502 total.

| Check | Value |
|---|---|
| Prod 6 endpoints plus the new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,837 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Broadcast cursor vs DB max | 18467 vs 18471. The external cron will pick these up |
| Unpushed commits | 0 before this report |
