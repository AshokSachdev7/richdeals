# DesiDime ingest 2026-12-24k (~20:50 IST)

**Result: 5 pushed LIVE (`201 count 5 []`). IndexNow HTTP 200 (8 urls).**
Stage 1: 34 cards, 18 resolved, 5 in DB, 6 rejected <24h, 7 fresh. All read in the Playwright tab.

| Item | DD card | Verified | Verdict |
|---|---|---|---|
| Fire-Boltt Fire-Lens F1 camera glasses B0FWRRL4Z3 | ₹5,999 | ₹5,999 / ₹19,999 (70%) ✓ | pushed, M.R.P. flagged |
| atomberg Razon 1200mm BLDC fan B0GRWF1H5C | ₹3,497 | ₹4,149 / ₹6,880 (40%) + ₹468 coupon → ~₹3,681 (DD adds a bank offer) | pushed at ₹4,149 + couponNote |
| Havells Epic Storm BLDC fan B0HGL7Y5ZH | ₹2,487 | ₹3,431 / ₹5,640 (39%) + ₹613 coupon → ~₹2,818 | pushed at ₹3,431 + couponNote |
| Solar helicopter car freshener (Flipkart HUMGQHGY6YYNHG4F) | ₹283 | ld+json ₹283 InStock; visible ₹283 / ₹890 (68%) ✓ | pushed |
| Costar 6L humidifier (Flipkart APFHQVYZPVAENYZZ) | ₹2,898 | ld+json ₹2,898 InStock; visible ₹2,898 / ₹4,999 (42%) ✓ | pushed |
| Havells Vitonica juicer mixer | ₹2,245 | no price, no add-to-cart | reject |
| Berger Walmasta 20L | ₹829 | only 1 left, per-unit M.R.P. only | reject |

Rejects written to data/dd-rejected.json.
CEO audit: prod 200, LIVE 18,690, PENDING 0, null price/image 0, posts 12-24 = 3, broadcast cursor 19338 vs DB max 19343 (external cron lag).
