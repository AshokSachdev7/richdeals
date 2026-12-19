# DesiDime 2026-12-19b (~20:55 IST)

**Result: 2 new deals pushed LIVE (bulk 201, count 2). IndexNow HTTP 200 for 5 urls.**

## Stage 1

32 cards discovered, 16 resolved to a product, 1 already in DB, 5 rejected in the last 24h, 10 fresh.

## Pushed (2), Nykaa, verified in a Playwright tab (Nykaa serves no Product ld+json)

| Item | Price / M.R.P. | Rating | Deal |
|---|---|---|---|
| The Body Shop Strawberry Body Butter 200 ml | ₹848 / ₹1,695 (50%) | 4.4 (878) | #18991 |
| The Body Shop Vitamin C Daily Glow Cleansing Polish Set (2 pcs) | ₹3,143 / ₹4,490 (30%) | 4.4 (5,352) | #18992 |

Price read from the rendered page ("Discounted price ₹…", "MRP₹…"), Add to Bag present, not out of stock; image from `images-static.nykaa.com` og:image. Affiliate: Cuelinks on the clean `/p/<id>` URL.

## Rejected (stamped in `data/dd-rejected.json`)

- **Grocery / low-ticket FMCG:** Fim dishwash gel ₹45 and jaggery 450 g / 900 g (Digihaat), Eveready 9 W bulb ₹29 (Zepto), Cetaphil cleanser 2-pack (Nykaa), Neutrogena face wash (Flipkart).
- **Location-locked:** Livpure Allura RO purifier on Zepto ("Loc Spec").
- **Health claim:** "Pill-Free" book (Amazon).

Script: `apps/api/_dd1219b-push.mjs`.

## CEO audit

| Check | Value |
|---|---|
| LIVE / PENDING | 18,339 / 0 |
| Posts 12-19 IST | 3 |
| Prod | Green per sitemon 12-19c |
