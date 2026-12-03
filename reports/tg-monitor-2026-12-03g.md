# TG-MONITOR tick — 2026-12-03g (~22:46 IST)

**Result:** 11/13 groups read in sidebar → 1 single-product Amazon candidate (cross-posted by 3 groups) → **1 NEW LIVE** (HTTP 201, count 1). IndexNow **HTTP 200, 4 URLs**.

## Funnel

| Stage | Count |
|---|---|
| Groups visible in sidebar (one-eval read) | 11 / 13 (Loot Deals 24x7, Deal Dibba not in top rows) |
| Single-product Amazon `/dp/` after shortlink resolve | 1 (SB Loots `amazn.lt`, Dealzone `link.amazon`, CoolzTricks `amzn.to` → same ASIN) |
| Dedup hit (`tg-multi-seen.json` / DB pid+slug+url) | 0 |
| Pushed LIVE | 1 |
| Skipped (category / multi-link / card / Zepto / own channel / already handled) | 9 |

## Pushed (status:live)

| # | Store | Product | pid | ₹ | MRP | Off |
|---|---|---|---|---|---|---|
| 18320 | Amazon | Solimo Borosilicate Glass Container with Air-Vent Lid, 420ml (Set of 3) | B0CXF4WG2V | 559 | 1,799 | 69% |

PDP `#corePriceDisplay .a-price-whole` = ₹559 (= channel price, no coupon), in stock (`#availability` + add-to-cart), "Lowest price in 30 days". `created:true` → no slug restore. Prod page 200.

## Skipped

Dealdost (₹500-off coupon, 2 links) · ONLINE SHOPPING DEALS B084S52XFQ + INDIAN CHEAP DEALS B0D8LH326T (handled 12-03e) · Rogerkart (Myntra category) · Hidden Loot (4 fkrt links) · IFS Tips (Zepto) · OMG LOOTDEALS (credit card) · NonStopDeals (Caprese category) · RichDeals (own channel).

Seen file: 6,386 entries (+B0CXF4WG2V).

## CEO audit (~23:30 IST)

| Check | Value | Status |
|---|---|---|
| LIVE / PENDING_REVIEW / EXPIRED | 17,697 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18320 (this tick) | OK |
| Posts | 523, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 12-01..12-03 = 2 each | OK (rule met today) |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins with PriceHistory rows: 4 cross 7d on 12-05, 82 on 12-06.**
- IFS redirector dead (0/103); thumb-id fallback Amazon-only.
- ~6 of 13 Telegram groups active.
- DesiDime Flipkart `/a/p/b?pid=` URLs nulled by `affiliate()`.
- #2012 broken Flipkart URL (un-pinned, noindex).
- Prod no REVALIDATE_SECRET — credentials, owner's call.
