# DesiDime ingest 2026-12-24h (~14:50 IST)

**Result: 4 pushed LIVE (`201 count 4 []`). IndexNow HTTP 200 (7 urls).**
Stage 1: 33 cards, 19 resolved, 1 in DB, 4 rejected <24h, 14 fresh. All read in the Playwright tab.

| Store | Item | DD card | Verified | Verdict |
|---|---|---|---|---|
| Amazon | Ritu plastic chopping board B01M0GQF1J | ₹80 | ₹80 / ₹285 (72%), in stock | pushed |
| Amazon | Noise Buds VS102 Plus B0DS2Y94LS | ₹999 | ₹999 / ₹3,999 (75%), 3.6 from 12k | pushed |
| Flipkart | Fastrack Revoltt FS1 Pro SMWHF7GMBFZ56FHE | ₹1,699 | visible ₹1,699 / ₹7,995 (79%); ld+json said ₹2,995 (other variant) | pushed, visible price used |
| Myntra | Stem fleece nightsuit set 37430985 | ₹585 | ₹585 / ₹2,299 (75% OFF) | pushed via InRDeals |
| Amazon | vivo V80 FE 5G | ₹45,315 | ₹52,999 | drift (bank offer) |
| Amazon | ECOVACS DEEBOT N30 Plus | ₹27,994 | ₹32,994 | drift |
| Amazon | BUILDSKILL concrete cutter | ₹16,575 | ₹16,999 | drift |
| Amazon | ZEBRONICS 100W party speaker | ₹5,684 | ₹6,315 | drift |
| Amazon | Halonix 20W LED batten | "₹113 a piece" | ₹337, M.R.P. only per unit | unclear, reject |
| Flipkart x4 / Hamaramall | GOVO, Ninja, KENT, Philips soundbars/fryers; wagari dryer | | stage-1 drift / no ld+json | reject |

All rejects were written to data/dd-rejected.json.
CEO audit: prod 200, LIVE 18,641, PENDING 0, null price/image 0, posts 12-24 = 2, broadcast cursor 19290 vs DB max 19294 (external cron lag).
