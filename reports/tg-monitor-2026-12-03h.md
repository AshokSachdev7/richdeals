# TG-MONITOR tick — 2026-12-03h (~23:58 IST)

**Result:** 11/13 groups read in sidebar → 2 single-product Amazon candidates → **1 NEW LIVE** (#18332, HTTP 201, count 1), 1 dedup repriced (#16652 ₹187 → ₹389), 1 drift reject. IndexNow **HTTP 200, 5 URLs**.

## Funnel

| Stage | Count |
|---|---|
| Groups visible in sidebar (one-eval read) | 11 / 13 (Loot Deals 24x7, Deal Dibba not in top rows) |
| Single-product Amazon `/dp/` after shortlink resolve | 2 |
| Dedup hit (`tg-multi-seen.json` / DB pid) | 1 → PDP re-verified, repriced |
| Drift-rejected | 1 (same post as dedup hit) |
| Pushed LIVE | 1 |
| Skipped (category / multi-link / coupon / Zepto / card / own channel / already handled) | 10 |

## Pushed (status:live)

| # | Store | Product | pid | ₹ | MRP | Off |
|---|---|---|---|---|---|---|
| 18332 | Amazon | Lacoste LC33 Digital Black Round Dial Kids Watch 2030072 | B0GR9XNXP1 | 3,400 | 8,500 | 60% |

Source: ONLINE SHOPPING DEALS, `link.amazon` shortlink resolved before ASIN read. PDP `#corePriceDisplay .a-price-whole` = ₹3,400, in stock (`#availability` + add-to-cart). Sibling of #18325 (green 2030069). `created:true` → no slug restore.

## Repriced (dedup hit on LIVE row)

- #16652 Just Herbs Luxe Infinite Glow Hydrating Foundation (B0GC61P1RZ) — DB ₹187 stale; PDP **₹389 / MRP 1,299 (70% off)**, in stock. `prisma.update` + PriceHistory row. Slug kept (`just-herbs-luxe-infinite-glow-hydrating-foundation-b0gc61p1rz`), pinged.

## Rejected

- Rogerkart B0GC61P1RZ post "₹133 (Regular ₹424)" vs PDP ₹389 → drift. DB row repriced instead (above).

## Skipped

CoolzTricks (Nike Jordan Myntra, 2 links) · SB Loots (Levi's Ajio category) · Dealzone (Solimo, done 12-03g) · Dealdost (₹500 coupon loot, 2 links) · Hidden Loot (4 fkrt links) · IFS Tips (Zepto) · INDIAN CHEAP DEALS (RR geyser, handled 12-03e) · OMG LOOTDEALS (credit card) · NonStopDeals (Caprese category) · RichDeals (own channel).

Seen file: 6,388 entries (+B0GR9XNXP1, +B0GC61P1RZ).

## CEO audit (~23:58 IST)

| Check | Value | Status |
|---|---|---|
| LIVE / PENDING_REVIEW / EXPIRED | 17,709 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18332, 0 min old | OK |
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
