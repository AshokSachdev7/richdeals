# TG-MONITOR tick — 2026-12-03e (~20:45 IST)

**Result:** 11/13 groups read in sidebar → 2 single-product Amazon candidates → **1 NEW LIVE** (HTTP 201, count 1), 1 dedup re-verified (no change). IndexNow **HTTP 200, 4 URLs**.

## Funnel

| Stage | Count |
|---|---|
| Groups visible in sidebar (one-eval read) | 11 / 13 (Loot Deals 24x7, Deal Dibba not in top rows) |
| Single-product Amazon `/dp/` after shortlink resolve | 2 |
| Dedup hit (`tg-multi-seen.json` / DB pid) | 1 → PDP re-verified |
| Pushed LIVE | 1 |
| Skipped (category / multi-link / grocery / card / own channel) | 10 |

## Pushed (status:live)

| # | Store | Product | pid | ₹ | MRP | Off |
|---|---|---|---|---|---|---|
| 18305 | Amazon | Home Centre Mimosa Storage Glass Jars, Set of 6 (250 ml) | B084S52XFQ | 234 | 349 | 33% |

Source: ONLINE SHOPPING DEALS, `link.amazon` shortlink resolved before ASIN read. PDP `#corePriceDisplay .a-price-whole` = ₹234, in stock (`#availability` + add-to-cart). Slug `home-centre-mimosa-storage-glass-jars-set-of-6-b084s52xfq`, `created:true` → no slug restore.

## Re-verified (dedup hit on LIVE row)

- B0D8LH326T RR geyser (INDIAN CHEAP DEALS) — PDP ₹5,749 in stock = LIVE #11191. No change.

## Skipped

Dealzone (category) · SB Loots (multiple Ajio links) · CoolzTricks Pantaloons (category) · Dealdost makhana (grocery, Flipkart) · Hidden Loot (4 fkrt links) · IFS Tips (Zepto) · OMG LOOTDEALS (credit card) · Rogerkart (Myntra category) · NonStopDeals Caprese (category) · RichDeals (own channel).

Seen file: 6,384 entries (+B084S52XFQ, +B0D8LH326T).

## CEO audit (~20:46 IST)

| Check | Value | Status |
|---|---|---|
| LIVE / PENDING_REVIEW / EXPIRED | 17,682 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18305, 0 min old | OK |
| Posts | 522, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-29..12-02 = 2 each; 12-03 = 1 | WATCH (CONTENT-SEO #2 next) |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins with PriceHistory rows: 4 cross 7d on 12-05, 82 on 12-06.**
- IFS redirector dead (0/103); thumb-id fallback Amazon-only.
- ~6 of 13 Telegram groups active.
- DesiDime Flipkart `/a/p/b?pid=` URLs nulled by `affiliate()`.
- #2012 broken Flipkart URL (un-pinned, noindex).
- Prod no REVALIDATE_SECRET — credentials, owner's call.
