# DESIDIME tick — 2026-12-04c (~04:29 IST)

**Result:** 27 cards → 7 product-resolved → 1 dup (re-verified, price unchanged), 4 rej<24h, 2 fresh → **both rejected → 0 pushed**. IndexNow **skipped (0 slugs)**.

## Funnel

| Stage | Count |
|---|---|
| Discovered (`/new` + homepage cards) | 27 |
| JUNK / GROCERY / hub / other-store dropped | 18 |
| Unresolved (Year-End Card Check promo) | 1 |
| Product-resolved | 7 |
| Already in DB (pid) | 1 (Amazon B01GDC0GMA Absorbia, #18302) |
| Rejected <24h skip | 4 (LG front load WMNHPYFHXFDMHGHB, Ajio Big Bold Sale, Instamart Senco silver, Amazon B0DNN9DFQ8 Vergo chair) |
| Fresh | 2 |
| Pushed | **0** |

## Dup re-verify

| Deal | pid | DB ₹ | PDP ₹ | Stock | Action |
|---|---|---|---|---|---|
| #18302 Absorbia Moisture Absorber, pack of 6 | B01GDC0GMA | 899 | 899 (`.a-price-whole`) | In stock, ATC ✓ | none, price unchanged |

## Rejected

| Card | pid | Card ₹ | PDP ₹ | Reason |
|---|---|---|---|---|
| #2205707 "LG Smart TV Deals \| Starting @ ₹15,674" | TVSHMYS2MNYXPFDX | — | 16,000 | Category post (multi-product), single-product rule |
| #2205703 "TCL Smart TV Deals \| Starting @ ₹27,184" | TVSHEZHH8HMWFY4Q | — | 32,276 | Category post, claimed price drifts vs PDP |

**Fix:** 04b wrote these two rejects to `data/dd-rejected.json` keyed by the DesiDime deal id, but the script's 24h-skip check looks up the **productId**, so both came back as "fresh". Re-keyed by pid (`Date.now()`); the file now has 2,617 keys. Both are skipped from the next tick on.

## CEO audit (~04:29 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,728 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18351, ~100 min old | OK (IFS ingest 04:53 next) |
| Posts | 524, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30..12-03 = 2 each; 12-04 = 1 (#656) | OK (#2 due CONTENT-SEO 06:39) |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins with PriceHistory rows: 4 cross 7d on 12-05, 82 on 12-06.**
- IFS 12-04b ingest tick abandoned before PDP verify (27 Amazon candidates). The next ingest tick (04:53) re-sweeps them.
- IFS redirector dead; thumb-id fallback Amazon-only.
- ~6 of 13 Telegram groups active.
- DesiDime Flipkart `/a/p/b?pid=` URLs nulled by `affiliate()`.
- #2012 broken Flipkart URL (un-pinned, noindex).
- Prod no REVALIDATE_SECRET — credentials, owner's call.
