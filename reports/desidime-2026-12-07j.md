# DesiDime 2026-12-07j (~18:50 IST)

**Result: 1 new LIVE deal (#18533, bulk count 1). IndexNow returned HTTP 200 for 4 urls.**

- **Stage 1:** 35 cards, 18 junk or other-store dropped, 12 resolved to a product, 2 already in the DB (CADLEC Edge Pro dry iron, Skillofun puzzle), 1 rejected within the last 24 hours (Daemon headphones), 9 fresh.
- **Skipped by stage 1:**
  - Action shoe: out of stock.
  - 2 Educart "₹0 + shipping" books: no price.
  - Hamaramall lipstick and JioMart cotton swabs: no ld+json.
  - Ajio and card-offer hubs.

| Item | Store | Card | Verified | Outcome |
|---|---|---|---|---|
| Natural Multani Mitti powder 400g (B0H6KF41LC) | Amazon | ₹129 / ₹699 | Logged-in tab: `.a-price-whole` 129, −82% (card MRP cross-checked; the strike read a per-100g rate), In stock, add-to-cart present | **NEW #18533.** Copy flags the inflated MRP and gives the per-100g price |
| Eveready 9W B22 LED bulb ×10 (BLBEKZ7HEAUH2AHZ) | Flipkart | ₹342 | In-tab ld+json: **₹676** / ₹1,300, InStock | **Rejected:** real price drift. Curl's "price-drift" flag was correct this time. Added to `dd-rejected.json` |

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints | 6/6 200 |
| LIVE / PENDING / EXPIRED | 17,899 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Newest deal | #18533, 0 min |
| Posts | 531, 0 coverless, 0 without SEO fields. 12-07 IST = 3 |
| tg-broadcast cursor | 18531 against DB max 18533, catching up (18521 → 18531) |
| Unpushed commits | 0 before this report |
