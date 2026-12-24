# DesiDime ingest 2026-12-24i (~16:50 IST)

**Result: 4 pushed LIVE (`201 count 4 []`). IndexNow HTTP 200 (7 urls).**
Stage 1: 33 cards, 18 resolved, 5 in DB, 6 rejected <24h, 7 fresh. Amazon read in the Playwright tab.

| ASIN | Item | DD card | PDP | Verdict |
|---|---|---|---|---|
| B0FMXCD9WG | Havells Adnis 1800W room heater | ₹1,279 | ₹1,599 / ₹2,999 (47%) + 20% coupon on PDP = ₹1,279 | pushed at ₹1,599, couponNote ~₹1,279 |
| B083DXLF85 | SPS transparent file folder, set of 5 | ₹298 | ₹298 / ₹999 (70%), 4.4 from 1,414 | pushed |
| B0DS2375DC | CELLECOR Cruzio BT headphones | ₹808 | ₹808 / ₹4,999 (84%), 1 rating | pushed, M.R.P. flagged |
| B0D2ZYVFVX | Morphy Richards 5L Classic Crisp Pro air fryer | ₹3,543 | ₹4,325 / ₹12,999 (67%) + ₹782 coupon = ₹3,543 | pushed at ₹4,325, couponNote ~₹3,543 |
| B08X4FR27S | tu casa table lamp | ₹311 | ₹2,238 | drift, reject |
| Flipkart x2 | Motorola AmphisoundX, CrossBeats Lumex Prism | | stage-1 drift | reject |

DD card prices here were post-coupon (channel-price-is-post-coupon): the deal price is the PDP price, and the coupon goes in couponNote.
Rejects written to data/dd-rejected.json.
CEO audit: prod 200, LIVE 18,656, PENDING 0, null price/image 0, posts 12-24 = 2, broadcast cursor 19305 vs DB max 19309 (external cron lag).
