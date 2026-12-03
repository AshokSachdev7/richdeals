# DesiDime ingest tick — 2026-12-04a (~00:32 IST)

**Result:** 35 cards → 11 product-resolved → 7 fresh after dedup + 24h guard → **1 NEW LIVE** (HTTP 201, count 1, `created:true`), 6 rejected, 1 dedup re-verified (no change). IndexNow **HTTP 200, 4 URLs**.

## Funnel

| Stage | Count |
|---|---|
| Cards (`/new` + homepage, stage 1, no per-deal fetch) | 35 |
| Dropped (JUNK / GROCERY / hub / non-product) | 12 |
| visit.desidime.com → merchant product URL | 11 |
| Dedup hit (DB pid + affiliateUrl + slug, incl. legacy null-pid) | 1 → re-verified |
| 24h re-reject guard (`dd-rejected.json`) | 3 (X card, Vergo B0DNN9DFQ8, BISSELL B0DHRYQJ91) |
| Fresh → PDP verify | 7 |
| Pushed LIVE | 1 |

## Pushed (status:live)

| # | Store | Product | pid | ₹ | MRP | Off |
|---|---|---|---|---|---|---|
| 18333 | Amazon | Imagimake Mapology World & India Map Puzzle with Capitals | B079XY9S18 | 999 | 1,149 | 13% |

PDP (logged-in Playwright tab): `#corePriceDisplay .a-price-whole` = ₹999, `#availability` In stock + add-to-cart. Variant "Mapology India and World Maps with Capitals" (`th=1&psc=1`). Image `91nlbrLGumL` from m.media-amazon.com. Slug `imagimake-mapology-world-india-map-puzzle-with-capitals-educational-toy-b079xy9s18`.

## Re-verified (dedup hit on LIVE row)

- #18302 Absorbia B01GDC0GMA — PDP ₹899 / MRP 1,374 = DB. No change.

## Rejected (recorded in `dd-rejected.json`)

- DIVISIVE jeans B0FGJ4KPCN — no featured offer (empty `.a-price-whole`, no ATC).
- S F Jeans shirt B0DPQLKTF4 — no featured offer.
- Scotch-Brite B0HDYNX8CB — unavailable; low-ticket FMCG.
- Lux Champion B0F6NG7QD7 — drift, card ₹209 vs PDP ₹629.
- Ajio 7bfa90a461ff — sale hub, not a product.
- Instamart 436a250f68ac — Senco silver bank-offer, not a listed price.

## CEO audit (~00:32 IST)

| Check | Value | Status |
|---|---|---|
| LIVE / PENDING_REVIEW / EXPIRED | 17,710 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18333, 1 min old | OK |
| Posts | 523, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 12-01..12-03 = 2 each; 12-04 day 32 min old | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins with PriceHistory rows: 4 cross 7d on 12-05, 82 on 12-06.**
- IFS redirector dead (0/103); thumb-id fallback Amazon-only.
- ~6 of 13 Telegram groups active.
- DesiDime Flipkart `/a/p/b?pid=` URLs nulled by `affiliate()`.
- #2012 broken Flipkart URL (un-pinned, noindex).
- Prod no REVALIDATE_SECRET — credentials, owner's call.
