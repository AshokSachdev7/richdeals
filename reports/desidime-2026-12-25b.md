# DesiDime ingest 2026-12-25b (~02:50 IST)

**Result: 5 pushed LIVE (`201 count 5 []`). IndexNow HTTP 200 (8 urls).**
Stage 1: 34 cards, 18 resolved, 5 in DB, 2 rejected <24h, 11 fresh. Output went to F: (C: full).

| Item | DD card | PDP | Verdict |
|---|---|---|---|
| Tosaa die-cast appam patra B0GF32YRZM | ₹485 | ₹485 / ₹1,369 (65%) ✓ | pushed |
| Hindware 6-flow overhead shower B0CXDX7DFK | ₹722 | ₹722 / ₹2,200 (67%) ✓ | pushed |
| ATTRO Eiffel 1L steel bottle B0D7VWVYBY | ₹278 | ₹278 / ₹899 (69%), 3.8 from 192 ✓ | pushed |
| Magnetic sticks & balls building set B0F3W2FVQ4 | ₹235 | ₹235 / ₹999 (76%) ✓ | pushed |
| Black Box x Shreyas Iyer playing cards B0F12SKXVK | ₹168 | ₹168 / ₹999 (83%) ✓ | pushed |
| Drying rope 10m | ₹149 | no PDP image | reject (image gate) |
| ZEORGIA USB-C hub | ₹962 | ASIN resolves to a ₹4,999 docking station | reject (mismatch) |
| Robustt shower filter | ₹574 | rated 2.4 (rejected at IFS 12-25b) | reject |
| HP 36A toner, KENIX 128GB microSD | | consumable / unknown-brand flash (fake-capacity risk) | skip |
| Flipkart Minutes Ramayana frame | | out of stock | reject |

Rejects written to data/dd-rejected.json.
CEO audit: prod 200, LIVE 18,714, PENDING 0, null price/image 0, posts 12-25 = 2, broadcast cursor vs DB max = external cron lag. ⚠ C: still full.
