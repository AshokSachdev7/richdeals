# TG-MONITOR tick — 2026-12-04b (~01:58 IST)

**Result:** 13 groups scanned (Playwright richDeals sidebar, one eval) → 2 single-product Amazon candidates → both dedup LIVE, PDP re-verified, price unchanged → **0 new, 0 repriced**. IndexNow **HTTP 200, 5 URLs** (2 slugs + `/`, `/offers`, `/sitemap.xml`).

## Funnel

| Stage | Count |
|---|---|
| Groups in `data/tg-groups.json` | 13 |
| Newest posts read (sidebar) | 11 visible |
| Single-product Amazon `/dp/` | 2 |
| Dedup (LIVE in DB) | 2 |
| PDP re-verify (`#corePriceDisplay .a-price-whole`, `#availability`, ATC) | 2/2 match |
| Pushed | 0 |

## Dedup re-verified

| Source | ASIN | Deal | DB ₹ | PDP ₹ | Stock | Action |
|---|---|---|---|---|---|---|
| Rogerkart "Just Herbs Foundation @ Rs.133" | B0GC61P1RZ | #16652 | 389 | 389 | In stock, ATC ✓ | none (channel ₹133 = coupon/variant claim, not PDP) |
| ONLINE SHOPPING DEALS "Lacoste LC33 Black 2030072 ₹3400" | B0GR9XNXP1 | #18332 | 3,400 | 3,400 | In stock, ATC ✓ | none |

Seen file: `9sbG4A2`, `B02tidnjr` added (6,390 entries).

## Skipped

- INDIAN CHEAP DEALS — RR geyser `B0gERU1zc` already seen.
- Dealzone — Myntra GAP (multi).
- CoolzTricks — Myntra Van Heusen (category).
- SB Loots — Ajio (multi).
- Dealdost — Mi TV Flipkart (multi).
- Hidden Loot — 4× fkrt.co (multi).
- IFS Tips — Zepto search.
- OMG — credit card promo.
- NonStopDeals — last post Oct 5 (stale).
- Deal Dibba, Loot Deals 24x7 — not in visible rows.

## CEO audit (~01:55 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,727 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18350, ~38 min old | OK |
| Posts | 524, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 12-04 = 1 (#656) | OK (#2 due later today) |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins with PriceHistory rows: 4 cross 7d on 12-05, 82 on 12-06.**
- IFS redirector dead; thumb-id fallback Amazon-only.
- ~6 of 13 Telegram groups active.
- DesiDime Flipkart `/a/p/b?pid=` URLs nulled by `affiliate()`.
- #2012 broken Flipkart URL (un-pinned, noindex).
- Prod no REVALIDATE_SECRET — credentials, owner's call.
