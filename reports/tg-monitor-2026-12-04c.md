# TG-MONITOR tick — 2026-12-04c (~02:40 IST)

**Result:** 13 groups scanned (Playwright richDeals sidebar, one eval) + SB Loots deep history → 2 unseen shortlinks → **1 new (Lux B0F6NG7QD7 ₹629, #18351), 1 repriced (#4264 Baidyanath ₹199→₹166)**. IndexNow **HTTP 200, 5 URLs** (2 slugs + `/`, `/offers`, `/sitemap.xml`).

## Funnel

| Stage | Count |
|---|---|
| Groups in `data/tg-groups.json` | 13 |
| Newest posts read (sidebar) | 11 visible, 0 new single-product |
| SB Loots deep history — unseen links | 2 (`amazn.lt/56mF853Z`, `fktr.in/TparO7z`) |
| Resolved single-product | 2 (Amazon B0F6NG7QD7, Flipkart AYDH75DXCMK5ZNRF) |
| Dedup (LIVE in DB) | 1 (#4264, price moved → repriced) |
| Pushed new | **1** |

## New / repriced

| Source | Product | pid | Deal | Old ₹ | PDP ₹ | MRP | Stock | Action |
|---|---|---|---|---|---|---|---|---|
| SB Loots `amazn.lt/56mF853Z` | Lux Champion men's semi-long cotton underwear, pack of 5 | B0F6NG7QD7 | #18351 | — | 629 | 820 (−23%) | "Only 1 left", ATC ✓ | **NEW** — bulk 201, count 1 |
| SB Loots `fktr.in/TparO7z` | Baidyanath Chyawanprash Avleha 1kg | AYDH75DXCMK5ZNRF | #4264 | 199 | 166 | — | InStock (ld+json) | **REPRICED** — `deal.update` + PriceHistory row, description ₹ synced |

Slugs: `lux-champion-mens-semi-long-cotton-underwear-pack-of-5-b0f6ng7qd7` (prod 200) · `baidyanath-chyawanprash-avleha-1kg-aydh75dxcmk5znrf`.

Seen file: `56mF853Z`, `TparO7z` added (6,392 entries).

## Skipped

- Dealzone — Myntra GAP (multi).
- CoolzTricks — Myntra Van Heusen (category).
- Dealdost — Mi TV Flipkart (multi).
- Hidden Loot — 4× fkrt.co (multi).
- IFS Tips — Zepto search.
- OMG — credit card promo.
- NonStopDeals — stale (Oct 5).
- Rogerkart, ONLINE SHOPPING DEALS, INDIAN CHEAP DEALS — newest already seen.
- Deal Dibba, Loot Deals 24x7 — not in visible rows.

## CEO audit (~02:50 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,728 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18351 (this tick) | OK |
| Posts | 524, 0 coverless | OK |
| Posts/day IST | 12-01 = 1, 12-02 = 2, 12-03 = 2, 12-04 = 1 (#656) | OK (#2 due CONTENT-SEO 06:39) |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins with PriceHistory rows: 4 cross 7d on 12-05, 82 on 12-06.**
- IFS redirector dead; thumb-id fallback Amazon-only.
- ~6 of 13 Telegram groups active.
- DesiDime Flipkart `/a/p/b?pid=` URLs nulled by `affiliate()`.
- #2012 broken Flipkart URL (un-pinned, noindex).
- Prod no REVALIDATE_SECRET — credentials, owner's call.
