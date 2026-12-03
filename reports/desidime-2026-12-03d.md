# DESIDIME tick — 2026-12-03d (~20:35 IST)

**Result:** 36 cards → 15 candidates → **3 NEW LIVE** (HTTP 201, count 3), 12 drift-rejected. IndexNow **HTTP 200, 6 URLs**.

## Funnel

| Stage | Count |
|---|---|
| Cards (`/new` + home) | 36 |
| Dropped (non-store / app / Myntra brand listing / JUNK) | 13 |
| Already in DB (pid dedup incl. null-pid legacy) | 3 |
| Too fresh (<24h guard) | 2 |
| Candidates verified | 15 |
| Kept | 3 |
| Drift-rejected (>₹1) | 12 |

## Pushed (status:live)

| # | Store | Product | pid | ₹ | MRP | Off |
|---|---|---|---|---|---|---|
| 18302–18304 | Amazon | Absorbia Moisture Absorber Classic, Pack of 6 | B01GDC0GMA | 899 | 1,374 | 35% |
| | Amazon | Orei DA21 Optical SPDIF/Coaxial to RCA Converter | B008EPW7TA | 2,399 | 7,499 | 68% |
| | Myntra (InRDeals) | fusion by glitchez V-Neck Thread Work Kurti | 36369757 | 439 | 1,099 | 60% |

Slugs: absorbia-moisture-absorber-classic-2205457, orei-da21-optical-spdif-coaxial-digital-2205418, fusion-v-neck-thread-work-straight-2205565. All `created:true` → no slug restore needed.

## Rejected — price drift (card ₹ → live ₹)

Flipkart RFRHKBHBBBZGRM7S 15,390→17,490 · COMHRZG88DF7BHJB 37,140→39,490 · RFRH95HMGSRAGXCG 74,640→81,990.
Amazon B0HJ2WDC27 215→219 · B0H6PZ61XD 46,990→53,990 · B0GTVMDK72 92,040→98,990 · B0GVJSTKS6 30,491→41,990 · B0H3KCDPZB 13,499→16,499 · B0DC6PQMV1 1,425→1,548 · B0DNN9DFQ8 5,966→6,889 · B0DHRYQJ91 17,527→17,777 · B0C5MXF7GF 5,412→6,699.

Pattern: DesiDime card prices are mostly post-bank-offer/coupon effective prices, not the PDP sticker.

## CEO audit (~20:35 IST)

| Check | Value | Status |
|---|---|---|
| LIVE / PENDING_REVIEW / EXPIRED | 17,681 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18304, 1 min old | OK |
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
