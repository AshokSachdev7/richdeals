# DesiDime 2026-12-12h (~19:30 IST)

**Result: 4 new deals pushed LIVE (bulk 201, count 4). IndexNow returned HTTP 200 for 7 urls.**

## Pipeline
- **Stage 1:** 37 discovered, 11 product-resolved, 2 already in the DB, 9 fresh.

## Pushed (4)
| Item | Price / M.R.P. | Verified by |
|---|---|---|
| Staze Gloss Lock 2-in-1 lipstick (Flipkart LSKHQYARSRSGGNYZ) | ₹199 / ₹499 | in-tab ld+json InStock, 4.3★ (2.4k) |
| CRAZY DIPS 3 ft teddy bear (Flipkart STFFT6JHFETXTXGN) | ₹248 / **₹1,599** | ld+json. The card M.R.P. of ₹1,999 was wrong; the page shows ₹1,599 |
| WROGN Comfy Khadi 35 L backpack (Flipkart BKPGHF3ZHYUJHHQV) | ₹499 / ₹2,999 | ld+json InStock, 4.0★ (4.6k) |
| NIVEA Soft Berry Blossom 200 ml (B07PGPY4XM) | ₹134 / ₹325 | Amazon PDP + ATC. M.R.P. taken from the M.R.P. line, not the per-100 ml rate |

## Rejected (added to the dd-rejected 24h skip)
- **Wrogn navy backpack BKPGHF3Z2HBYRB2B:** card ₹349 vs ld+json ₹499.
- **Parachute protein conditioner B0GR61SGL2:** card ₹98 vs PDP ₹169 (coupon-gated).
- **Not single products or not eligible:** Galaxystore Amazon Music trial (app promo), JioMart Milma ghee (grocery), JioMart Surf Excel (FMCG, no ld+json).

## Note
A bare `flipkart.com/p/itm…` returns 404 in the tab. Any slug segment works (`/item/p/itm…?pid=`).

## CEO audit
- Prod is green and the null price/image count is 0 (per IFS 12-12h).
- LIVE is 18,107 after this push.
- 12-12 IST has 3 posts.
