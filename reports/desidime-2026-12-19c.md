# DesiDime 2026-12-19c (~22:55 IST)

**Result: 8 new deals pushed LIVE (bulk 201, count 8), all Myntra via InRDeals. IndexNow HTTP 200 for 11 urls.**

## Stage 1

37 cards discovered, 23 resolved to a product, 2 already in DB, 4 rejected in the last 24h, 17 fresh.

## Pushed (8), Myntra (stage-1 live read + curl `mrp`/`discountedPrice` re-check)

| Item | Price / M.R.P. |
|---|---|
| Skechers button-down perf polo, burgundy (39456094) | ₹599 / ₹1,999 |
| Skechers SL mesh scribble tee, green (31396250) | ₹599 / ₹1,999 |
| Skechers women's solid V-neck tee, grey (31101248) | ₹1,049 / ₹3,499 |
| Skechers men's solid high-neck tee, blue (31102122) | ₹1,589 / ₹5,299 |
| Skechers men's core polo, white (32942407) | ₹539 / ₹1,799 |
| Skechers MI 2026 official IPL jersey, boys (40567539) | ₹574 / ₹2,299 |
| Skechers MI 2026 official IPL fan jersey, men (40502679) | ₹624 / ₹2,499 |
| American Tourister Wave logo backpack, red (25572264) | ₹999 / ₹1,450 |

Images from `assets.myntassets.com`. Affiliate: InRDeals on `https://www.myntra.com/<id>`.

## Rejected (stamped in `data/dd-rejected.json`)

- **Colour duplicates:** Skechers perf polo 39456018 and core polo 32942400 (another colour of a pushed item).
- **Amazon drift** (PDP vs DesiDime): Whirlpool 235 L fridge ₹26,290 vs ₹19,790; Lifelong 2500 W travel adapter ₹999 vs ₹979; Godrej Crusader Lite counter ₹16,099 vs ₹14,477; Sleepwell dual mattress ₹8,599 vs ₹8,170; Lifelong duffle ₹599 vs ₹589.
- **Unverifiable:** B S Melamine 40-pc dinner set on Digihaat (no ld+json).
- **Drift:** Doctor Ortho Plus slippers on Flipkart (stage 1).

Script: `apps/api/_dd1219c-push.mjs`.

## CEO audit

| Check | Value |
|---|---|
| LIVE / PENDING | 18,354 / 0 |
| New page spot-check | 200 |
| Prod | Green per sitemon 12-19e |
