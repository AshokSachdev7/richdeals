# TG-MONITOR tick — 2026-12-03f (~21:46 IST)

**Result:** 11/13 groups read in sidebar → 2 single-product candidates → **0 NEW LIVE**, 1 dedup repriced (#12558 ₹1,774 → ₹1,875), 1 drift reject. IndexNow **HTTP 200, 4 URLs**.

## Funnel

| Stage | Count |
|---|---|
| Groups visible in sidebar (one-eval read) | 11 / 13 (Loot Deals 24x7, Deal Dibba not in top rows) |
| Single-product candidates after shortlink resolve | 2 (1 Amazon, 1 Flipkart) |
| Dedup hit (`tg-multi-seen.json` / DB pid) | 1 → PDP re-verified, repriced |
| Drift-rejected | 1 |
| Pushed LIVE | 0 |
| Skipped (category / multi-link / card / Zepto / own channel / already handled) | 9 |

## Pushed (status:live)

None.

## Repriced (dedup hit on LIVE row)

- #12558 BOXJOY 5-Shelf Shoe Rack with 5 Doors (B0DLVGWRVJ) — posted by SB Loots (`amazn.lt`) and Dealdost (2× `amzn.to` → `/s?` field-asin). PDP `#corePriceDisplay .a-price-whole` = **₹1,875 / MRP 2,290 (18% off)**, in stock vs DB ₹1,774. `prisma.update` + PriceHistory row. Slug kept (`boxjoy-5-shelf-shoe-rack-with-5-doors-steel-hook-holder-black-b0dlvgwrvj`), pinged.

## Rejected

- Flipkart MSCGHFDUGHV4CDWM BOROPLUS Soft Light Moisturising Cream 500ml (Dealzone, `fktr.in`): post "Loot at ₹128" vs PDP ld+json **₹342** InStock → drift. Also low-ticket FMCG.

## Skipped

CoolzTricks (Myntra category, multi) · Rogerkart (Myntra category) · Hidden Loot (4 fkrt links) · IFS Tips (Zepto) · OMG LOOTDEALS (credit card) · NonStopDeals (Caprese category) · RichDeals (own channel) · ONLINE SHOPPING DEALS B084S52XFQ + INDIAN CHEAP DEALS B0D8LH326T (handled 12-03e).

Seen file: 6,385 entries (+MSCGHFDUGHV4CDWM).

## CEO audit (~21:46 IST)

| Check | Value | Status |
|---|---|---|
| LIVE / PENDING_REVIEW / EXPIRED | 17,694 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18317, 29 min old | OK |
| Posts | 523, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-29..12-03 = 2 each | OK (rule met today) |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins with PriceHistory rows: 4 cross 7d on 12-05, 82 on 12-06.**
- IFS redirector dead (0/103); thumb-id fallback Amazon-only.
- ~6 of 13 Telegram groups active.
- DesiDime Flipkart `/a/p/b?pid=` URLs nulled by `affiliate()`.
- #2012 broken Flipkart URL (un-pinned, noindex).
- Prod no REVALIDATE_SECRET — credentials, owner's call.
