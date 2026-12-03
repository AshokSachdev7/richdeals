# DESIDIME tick — 2026-12-03e (~22:32 IST)

**Result:** 34 cards → 9 fresh candidates → **2 NEW LIVE** (HTTP 201, count 2), 2 dedup repriced (Bosch fridges), 7 rejected. IndexNow **HTTP 200, 7 URLs**.

## Funnel

| Stage | Count |
|---|---|
| Cards (`/new` + home) | 34 |
| Dropped (JUNK / GROCERY / non-store) | 14 |
| Dropped at resolve (WhatsApp link, Dot & Key collection page, Solimo unresolved) | 3 |
| Resolved to single product | 16 |
| Dedup hit (DB pid incl. null-pid legacy) | 5 → PDP re-verified, 2 repriced |
| 24h reject guard | 2 |
| Fresh candidates verified | 9 |
| Kept | 2 |
| Rejected (drift / unavailable) | 7 |

## Pushed (status:live)

| # | Store | Product | pid | ₹ | MRP | Off |
|---|---|---|---|---|---|---|
| 18318 | Amazon | Novo Baby Smart Activity Fun & Learning Geometric Sorter Blocks | B0DRVKV1W6 | 167 | 499 | 67% |
| 18319 | Flipkart | DOXMO Super Induction Bottom Non-Stick Coated Cookware Set of 10 Pcs | CKSGKYQWZVSZXSTF | 843 | 3,560 | 76% |

Slugs: novo-baby-smart-activity-fun-2205595, super-induction-bottom-non-stick-coated-2205590. Both `created:true` → no slug restore. DOXMO title had "@ ₹843" stripped (title-rupee rule). Amazon verified in logged-in tab (`#corePriceDisplay .a-price-whole` + `#availability` + add-to-cart); Flipkart via ld+json `productLd()` (₹843, InStock).

## Repriced (dedup hit on LIVE row)

- #8941 Bosch 335L Max Flex triple-door (B0GMPXF2SY): ₹41,990 → **₹44,990** / MRP 69,790 (36% off).
- #15689 Bosch 368L double-door with water dispenser (B0GPQR66B7): ₹39,990 → **₹41,989** / MRP 73,590 (43% off).

Both `prisma.update` + PriceHistory row, slugs kept, pinged. B0DLVGWRVJ (₹1,875), B01GDC0GMA (₹899), B008EPW7TA (₹2,399) re-verified = DB, no change.

## Rejected — card ₹ → PDP ₹

B0CXZLRLTX HirTa laptop sleeve 199 → no buybox/ATC (unavailable) · B0HBPQN3LH Havells Adonia Spin+ 10L 9,094→11,160 · B089SZH7G4 cut-resistant gloves 192→227 · B0H6PZ61XD Hisense 55E7S Pro 46,990→53,990 · B0DNN9DFQ8 Vergo chair 5,966→6,889 · B0DHRYQJ91 BISSELL CrossWave 17,527→17,777 · B0C5MXF7GF AO Smith 15L 5,412→6,699.

All 7 written to `data/dd-rejected.json` (24h skip) — 12-03d rejects were never recorded there, which is why 4 of them came back this tick.

## CEO audit (~22:32 IST)

| Check | Value | Status |
|---|---|---|
| LIVE / PENDING_REVIEW / EXPIRED | 17,696 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18319, 0 min old | OK |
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
