# DesiDime ingest 2026-12-25a (~00:50 IST)

**Result: 2 pushed LIVE (`201 count 2 []`). IndexNow HTTP 200 (5 urls).**
Stage 1: 20 cards, 9 resolved, 3 in DB, 6 fresh. Output went to F: (C: full).

| Item | DD card | PDP | Verdict |
|---|---|---|---|
| Amazon Basics 16" table fan B0GN98K98J | ₹953 | ₹1,225 / ₹2,499 (51%) + ₹273 coupon = ₹952 ✓ | pushed + couponNote |
| HP S1000 wireless mouse B0847MDVNB | ₹289 | ₹289 / ₹1,098 (74%), 3.8 from 1,066 ✓ | pushed |
| Karbonn Rebel 4/64GB | ₹9,449 | ₹10,499 (bank-card price on DD) | drift, reject |
| Acrylic cocktail jigger | ₹67 | — | low-value bar tool, skip |
| Samsung Galaxy F70 Pro (FK), BEARDO kit (Myntra) | | stage-1 drift | reject |

Rejects written to data/dd-rejected.json.
CEO audit: prod 200, LIVE 18,706, PENDING 0, null price/image 0, posts 12-25 = 2, broadcast cursor 19357 vs DB max 19359 (external cron lag).
⚠ C: still 100% full.
