# DESIDIME tick — 2026-12-04d (~06:28 IST)

**Result:** 27 cards → 8 product-resolved → 1 dup (price unchanged since 04c), 7 rej<24h, 0 fresh → **0 pushed**. IndexNow **skipped (0 slugs)**. DesiDime listing unchanged since 04c.

## Funnel

| Stage | Count |
|---|---|
| Discovered (`/new` + homepage cards) | 27 |
| JUNK / GROCERY / hub / other-store dropped | 18 |
| Product-resolved | 8 |
| Already in DB (pid) | 1 (Amazon B01GDC0GMA Absorbia, #18302) |
| Rejected <24h skip | 7 (LG front load WMNHPYFHXFDMHGHB, LG TV TVSHMYS2MNYXPFDX, TCL TV TVSHEZHH8HMWFY4Q, Ajio 7bfa90a461ff, Year-End Card Check f6f1b0f2a65e, Instamart Senco silver 436a250f68ac, Amazon B0DNN9DFQ8 Vergo chair) |
| Fresh | 0 |
| Pushed | **0** |

## Dup re-verify

| Deal | pid | DB ₹ | PDP ₹ | Action |
|---|---|---|---|---|
| #18302 Absorbia Moisture Absorber, pack of 6 | B01GDC0GMA | 899 | 899 (Playwright `.a-price-whole`, in stock + ATC at 04c, ~2h ago) | none |

This tick's mobile-UA curl got a 3.8 KB bot stub (no `priceAmount`, no ATC), so it couldn't confirm the price. The card's price still matches the DB, so this is not a repost.

## Rejected

None new. The 24h skip covered all 7 resolved non-dups. The pid re-key made at 04c held: the LG/TCL TV category posts did not come back as fresh.

## CEO audit (~06:28 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 (sitemon 06:06) | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,741 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18363, ~79 min old | OK |
| Posts | 524, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30..12-03 = 2 each; 12-04 = 1 (#656) | OK (#2 due CONTENT-SEO 06:39) |
| Crons | 9/9 | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins with PriceHistory rows: 4 cross 7d on 12-05, 82 on 12-06.**
- IFS redirector dead; thumb-id fallback Amazon-only.
- ~6 of 13 Telegram groups active.
- DesiDime Flipkart `/a/p/b?pid=` URLs nulled by `affiliate()`.
- #2012 broken Flipkart URL (un-pinned, noindex).
- Prod no REVALIDATE_SECRET — credentials, owner's call.
