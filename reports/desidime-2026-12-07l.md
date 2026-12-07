# DesiDime 2026-12-07l (~22:45 IST)

**Result: 2 new LIVE deals (#18550–#18551, bulk count 2). IndexNow returned HTTP 200 for 5 urls.**

Stage 1 found 34 cards:

- 12 resolved to a product.
- 2 already in the DB: BSB blanket (pushed by ifs 12-07l) and Solimo glass lunch box.
- 8 were rejected within the last 24 hours.
- 2 were fresh. Both were checked against the DB before the push (0 hits).

| Item | Store | Card | Verified | Outcome |
|---|---|---|---|---|
| Rupa Jon men's vest ×5 (VESEXANCFAY3GZXE) | Flipkart | ₹225 | In-tab ld+json **225** InStock, MRP ₹450, "lowest price live" | **NEW.** Stage 1's curl read ₹330 and flagged price drift. The tab read is correct, which matches the known problem of Flipkart serving curl the wrong price ([[flipkart-pdp-needs-browser]]) |
| Rudrisha cosmetic drawer organizer | Shopsy → Cuelinks | ₹176 | Shopsy page: `finalPrice` 176, `mrp` 999, no Sold Out | **NEW.** Copy flags the inflated MRP |

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints | 6/6 200 |
| LIVE / PENDING / EXPIRED | 17,917 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Newest deal | #18551, 0 min |
| Posts | 531, 0 coverless, 0 without SEO fields. 12-07 IST = 3 |
| tg-broadcast cursor | 18549 against DB max 18551, catching up |
| Unpushed commits | 0 before this report |
