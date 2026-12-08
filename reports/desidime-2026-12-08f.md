# DesiDime 2026-12-08f (~10:45 IST)

**Result: 1 new LIVE deal (bulk count 1). IndexNow returned HTTP 200 for 4 urls.**

- **Stage 1:** 20 cards, 10 resolved to a product, 2 already in the DB, 8 fresh. All 7 Amazon candidates were PDP-read in the logged-in tab.
- **Dedup:** the one deal pushed was checked against the DB first (0 hits).

| ASIN | Item | Card | PDP | Outcome |
|---|---|---|---|---|
| B0DMT9FY9N | Pigeon medium bamboo chopping board + knife | ₹296 | ₹296 / ₹695 (57%), add-to-cart present | **NEW** |
| B0FP2SLVH1 | CANDY 602L side-by-side fridge | ₹48,365 | ₹51,990 | Rejected (bank-offer card price) |
| B0HJCSFFHZ | Bosch 12/7kg washer-dryer | ₹55,365 | ₹64,990 | Rejected (bank-offer card price) |
| B0DFHZC7FS | Whirlpool 60cm filterless chimney | ₹10,590 | ₹12,590 | Rejected (drift) |
| B08Y6JCJLC | Vector X expander ring | ₹86 | ₹147 | Rejected (drift) |
| B0CF99XGDX | Happilo Rakhi gift pack | ₹238 | ₹251 | Rejected (drift and food) |
| B0BX9WTCBH | AIPL masking tape | ₹24 | ₹24 | Rejected (Min-Buy, low-ticket) |

All 6 rejects were added to `dd-rejected.json`.

## CEO audit

- Prod 6/6 200 (checked in ifs 12-08f, 10:40).
- Everything else is unchanged since sitemon 12-08k.
