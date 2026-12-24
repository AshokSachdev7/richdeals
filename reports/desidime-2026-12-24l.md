# DesiDime ingest 2026-12-24l (~22:50 IST)

**Result: 2 pushed LIVE (`201 count 2 []`). IndexNow HTTP 200 (5 urls).**
Stage 1: 34 cards, 20 resolved, 6 in DB, 6 rejected <24h, 8 fresh. Stage-1 output was written to F: (apps/api/_dd24l.json) because C: is full.

| Item | DD card | PDP | Verdict |
|---|---|---|---|
| Fire-Boltt Ninja Call Pro Max smartwatch B0F3CR7W8T | ₹941 | ₹941 / ₹14,999 (94%), 3.4 from 1,262 | pushed, M.R.P. flagged |
| Solimo borosilicate glass fridge bottle B0DT79J4K6 | ₹251 | ₹251 / ₹799 (69%), 4.1 from 53 | pushed |
| Foxsky 40" FHD QLED TV | ₹10,800 | ₹13,499, no PDP image | drift, reject |
| Flipkart x3: Portronics keyboard, Hindware geyser, ASUS ExpertBook | | stage-1 drift | reject |
| Funcity triple-deal (event pass) | | no ld+json | reject |
| Ramam chia/flax combo | | out of stock (and grocery) | reject |

Rejects written to data/dd-rejected.json.

⚠ C: is still 100% full (0 MB free). See ifs-2026-12-24l; owner action needed.

CEO audit: prod 200, LIVE 18,696, PENDING 0, null price/image 0, posts 12-24 = 3, broadcast cursor 19347 vs DB max 19349 (external cron lag).
