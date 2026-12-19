# DesiDime 2026-12-20a (~00:55 IST)

**Result: 3 new deals pushed LIVE (bulk 201, count 3). IndexNow HTTP 200 for 6 urls.**

## Stage 1

31 cards discovered, 15 resolved to a product, 1 already in DB, 4 rejected in the last 24h, 10 fresh.

## Pushed (3)

| Item | Price / M.R.P. | Rating | Verified |
|---|---|---|---|
| adidas men's Base-Loud running shoes (B0D9YGK78R) | ₹1,368 / ₹3,599 | 4.1 (29) | Amazon tab, ATC |
| Star X stretchable boxing hand wraps (B0BZLCXXCT) | ₹152 / ₹399 | 1 rating | Amazon tab, ATC |
| Mufti men's self-design pullover, olive (36210174) | ₹659 / ₹2,999 | — | Myntra stage-1 live read + curl `discountedPrice` |

Mufti goes through InRDeals. The Star X M.R.P. is the PDP's ₹399, not DesiDime's ₹300.

## Rejected (stamped in `data/dd-rejected.json`)

- **Amazon drift:** Olay Regenerist day cream (PDP ₹900 vs ₹808); Olay Regenerist gift pack (₹1,155 vs ₹1,068).
- **Stage-1 fails:** Titan Raga Viva on Flipkart (price drift), Timex TWEG39200 on Myntra (out of stock), Digihaat steel flask set (no ld+json).
- **FMCG / low ticket:** Cleevo descaler, Trend silicone dish gloves ₹145.

Script: `apps/api/_dd1220a-push.mjs`.

## CEO audit

| Check | Value |
|---|---|
| LIVE / PENDING | 18,367 / 0 |
| Posts 12-20 IST | 2 |
| Prod | Green per sitemon 12-20a |
