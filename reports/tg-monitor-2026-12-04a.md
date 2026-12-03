# TG-MONITOR tick — 2026-12-04a (~00:50 IST)

**Result:** 11/13 groups read in sidebar → 3 single-product Amazon candidates → all dedup hits → **0 NEW LIVE**, 0 repriced (Just Herbs #16652 re-verified ₹389 = DB). IndexNow **HTTP 200, 4 URLs**.

## Funnel

| Stage | Count |
|---|---|
| Groups visible in sidebar (one-eval read) | 11 / 13 (Loot Deals 24x7, Deal Dibba not in top rows) |
| Single-product candidates after shortlink resolve | 3 (all Amazon) |
| Dedup hit (`tg-multi-seen.json` / DB pid) | 3 → 1 PDP re-verified, 2 already handled today |
| Repriced | 0 |
| Pushed LIVE | 0 |
| Skipped (category / multi-link / FMCG / Zepto / card / own channel) | 9 |

## Pushed (status:live)

None.

## Re-verified (dedup hit on LIVE row)

- #16652 Just Herbs Luxe Infinite Glow Hydrating Foundation (B0GC61P1RZ). Rogerkart posted "@ Rs.133, Reg 424". The `/r/` shortlink does not HTTP-redirect, so the ASIN was scraped from the body (`?tag=rogerkart-21`). PDP `#corePriceDisplay .a-price-whole` = **₹389 / MRP ₹1,299**, In stock, add-to-cart present, no coupon. That equals the DB price, so no update was needed. The post price of ₹133 drifts from the PDP and was not used. Slug pinged.

## Already handled

- B0GR9XNXP1 Lacoste LC33 black (ONLINE SHOPPING DEALS): #18332 LIVE ₹3,400, handled in 12-03h.
- B0D8LH326T RR geyser (INDIAN CHEAP DEALS): #11191 LIVE ₹5,749, handled in 12-03e.

## Skipped

SB Loots (Parachute via myntr.it, multi/FMCG) · CoolzTricks (Myntra Van Heusen category) · Dealzone (Titan, 2 myntr.it category links) · Dealdost (Mi TV, multiple fkrt.cc) · Hidden Loot (4 fkrt.co) · IFS Tips (Zepto) · OMG LOOTDEALS (credit card) · NonStopDeals (Caprese category) · RichDeals (own channel).

Seen file: 6,388 entries (no additions; every candidate was already seen).

## CEO audit (~00:47 IST)

| Check | Value | Status |
|---|---|---|
| LIVE / PENDING_REVIEW / EXPIRED | 17,710 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18333, ~16 min old | OK |
| Posts | 524, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 12-01..12-03 = 2 each; 12-04 = 1 | OK (day just started, #2 due) |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins with PriceHistory rows: 4 cross 7 days on 12-05, 82 on 12-06.**
- IFS redirector dead (0/103); the thumb-id fallback works only for Amazon.
- About 6 of 13 Telegram groups active.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`.
- #2012 broken Flipkart URL (un-pinned, noindex).
- Prod has no REVALIDATE_SECRET. That is a credentials matter, so it is the owner's call.
