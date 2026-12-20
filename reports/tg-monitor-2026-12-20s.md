# TG monitor 2026-12-20s (~18:58 IST)

**Result: 1 new deal pushed LIVE (bulk 201, count 1) and 1 live row repriced. IndexNow HTTP 200 for 5 urls.**

## Pushed

| Item | Price / M.R.P. | Rating | Verified |
|---|---|---|---|
| Lifelong LLHFD442 4.2 L air fryer, Flipkart (AFRHDWQCENQAKADC) | ₹2,999 / ₹12,499 (76%) | 4.2 (8,743); copy flags the high M.R.P. | SB Loots fktr.in → pid; Flipkart tab ld+json ₹2,999 InStock, M.R.P. rendered |

## Repriced (PriceHistory written)

- **#1537 Onida 43" QLED 4K Fire TV Q43UFD (B0GQC14DKQ):** ₹28,599 → **₹24,999** (M.R.P. ₹41,490, 40%). Dealdost "at 23999" needs a ₹1,000 coupon plus YES Bank EMI, so it was pushed at the PDP price. The legacy slug containing "21499" is kept (known since 12-15; changing it would 404).

## Skipped

- **Dealzone:** Myntra 41074794 at ₹39 (body scrub, low-ticket FMCG).
- **ONLINE SHOPPING:** Cello 6 L pedal bin at ₹290. Already repriced to ₹290 in IFS 20j (#18925).

All 4 links added to `data/tg-multi-seen.json`.

## CEO audit

| Check | Value |
|---|---|
| Prod | Green per sitemon 12-20s |
| PENDING | 0 |
| Posts 12-20 IST | 3 (day closed) |

Scripts: `apps/api/_tg1220s-push.mjs`, `_tg1220s-reprice.cjs`.
