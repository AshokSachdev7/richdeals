# DESIDIME tick — 2026-12-04b (~02:30 IST)

**Result:** 32 cards → 9 product-resolved → 1 dup, 5 rej<24h → 3 fresh Flipkart → **all 3 rejected → 0 pushed**. IndexNow **skipped (0 slugs)**.

## Funnel

| Stage | Count |
|---|---|
| Discovered (`/new` + homepage cards) | 32 |
| JUNK / GROCERY / hub / other-store dropped | 18 |
| Product-resolved | 9 |
| Already in DB (pid) | 1 (Amazon B01GDC0GMA Absorbia ₹899) |
| Rejected <24h skip | 5 (Ajio Big Bold Sale, X card, Instamart Senco silver, Amazon B0DNN9DFQ8 Vergo chair, Amazon B0DHRYQJ91 BISSELL) |
| Fresh | 3 |
| Pushed | **0** |

## Rejected

| Card | pid | Card ₹ | PDP ₹ (ld+json) | Reason |
|---|---|---|---|---|
| #2205712 "LG FRONT LOAD 12KG - HDFC CC 15224 off" | WMNHPYFHXFDMHGHB | 33,766 | 48,990 | Price drift ₹15,224 — card price is HDFC-card-only bank offer, not PDP |
| #2205707 "LG Smart TV Deals \| Starting @ ₹15,674" | TVSHMYS2MNYXPFDX | — | 16,000 (32" LB65) | Category post (multi-product), single-product rule |
| #2205703 "TCL Smart TV Deals \| Starting @ ₹27,184" | TVSHEZHH8HMWFY4Q | — | 32,276 (50" S5K) | Category post + claim drifts 19% vs PDP |

All 3 added to `data/dd-rejected.json` (`Date.now()`), 24h skip.

## CEO audit (~02:28 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,727 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18350, ~81 min old | OK (IFS ingest 02:23 tick running/next, TG 02:37) |
| Posts | 524, 0 coverless | OK |
| Posts/day IST | 12-04 = 1 (#656) | OK (#2 due CONTENT-SEO 06:39) |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins with PriceHistory rows: 4 cross 7d on 12-05, 82 on 12-06.**
- IFS redirector dead; thumb-id fallback Amazon-only.
- ~6 of 13 Telegram groups active.
- DesiDime Flipkart `/a/p/b?pid=` URLs nulled by `affiliate()`.
- #2012 broken Flipkart URL (un-pinned, noindex).
- Prod no REVALIDATE_SECRET — credentials, owner's call.
