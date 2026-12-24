# DesiDime ingest 2026-12-24j (~19:00 IST)

**Result: 6 pushed LIVE (`201 count 6 []`). IndexNow HTTP 200 (9 urls).**
Stage 1: 36 cards, 23 resolved, 5 in DB, 4 rejected <24h, 14 fresh. All read in the Playwright tab.

| Item | DD card | PDP | Verdict |
|---|---|---|---|
| USHA Aquerra 25L geyser B0HKZQS549 | ₹8,338 | ₹11,099 / ₹21,990 (50%), ₹2,261 coupon → ~₹8,838 (DD adds a bank offer) | pushed at ₹11,099 + couponNote |
| Puma Melanite sneakers B0C5J873FL | ₹1,346 | ₹1,396 / ₹4,499 (69%), 4.0 from 1,456 | pushed at PDP ₹1,396 |
| OTEK Epic FHD projector B0DPHB2D1B | ₹5,499 | ₹5,999 + ₹500 coupon = ₹5,499 ✓ | pushed + couponNote |
| BISSELL CrossWave OmniForce B0DHRYQJ91 | ₹9,980 | ₹9,980 / ₹33,999 (71%) ✓ | pushed, M.R.P. flagged |
| Crossbeats Vector band B0H5QCGFDH | ₹3,699 | ₹3,999 + ₹300 coupon = ₹3,699 ✓ | pushed + couponNote |
| TRIGGR Kraken X1 Plus (Flipkart ACCH3CZ255H2VZHR) | ₹799 | ld+json ₹799 InStock; visible ₹799 / ₹3,999 (80%) ✓ | pushed |
| Havells Fabia Slim 15L geyser | ₹7,974 | ₹10,350, no coupon | drift, reject |
| Havells Comforter heater | ₹3,277 | ₹4,348 − 15% coupon ≈ ₹3,696 | drift (bank), reject |
| MILTON Artis 1000W mixer | ₹3,213 | ₹4,153, rated 1.0 (2) | reject |
| RGB neon LED strip | ₹399 | ₹649 | drift, reject |
| Bloom With Grace tote | ₹99 | ₹99 but no image on the PDP | reject (image gate) |
| GO DESi coconut laddu | ₹128 | — | grocery, skip |
| Flipkart Hindware geyser, Philips dry iron | | stage-1 drift | reject |

Rejects written to data/dd-rejected.json.
CEO audit: prod 200, LIVE 18,677, PENDING 0, null price/image 0, posts 12-24 = 3, broadcast cursor 19324 vs DB max 19330 (external cron lag).
