# Telegram deal monitor 2026-12-27b (01:12 IST)

**6 new deals live, 4 live deals repriced. IndexNow HTTP 200 (13 URLs).**

## Coverage

- Read to the newest message: CoolzTricks, Dealzone, SB Loots, ONLINE SHOPPING, Rogerkart, Dealdost.
- Checked in the sidebar only, nothing recent: IndiaFreeStuff Tips, Hidden Loot, NonStopDeals, Loot Deals 24x7, OMG LOOTDEALS, INDIAN CHEAP DEALS.
- Not checked: Deal Dibba, which is not in the sidebar.
- 26 links resolved.

## New

| Id | Store | Product | Price | MRP | Off |
|---|---|---|---|---|---|
| 19592 | Amazon | Bajaj Almond Drops Hair Serum 100 ml | ₹136 | ₹360 | 62% |
| 19593 | Flipkart | Royal Enfield Stealth of Command Open Face Helmet (L) | ₹1,610 | ₹2,990 | 46% |
| 19594 | Flipkart | Royal Enfield Jet of Drive ID Open Face Helmet (XL) | ₹1,110 | ₹2,400 | 54% |
| 19595 | Flipkart | Steelbird Air SBH 57 Full Face Helmet (Black) | ₹2,299 | ₹3,899 | 41% |
| 19596 | Myntra | Nike Air Jordan 1 Low Men's Shoes (Black) | ₹6,297 | ₹8,995 | 30% |
| 19597 | Myntra | Nike Air Jordan 1 Low Men's Sneakers (White) | ₹6,297 | ₹8,995 | 30% |

All were in stock on the product page. The Stealth helmet has no rating and the Jet helmet only 4; both deal pages say so.

## Repriced

| Id | Product | Old | New |
|---|---|---|---|
| 14952 | Activa 15L geyser | ₹3,699 | ₹3,514 |
| 106 | Cetaphil SA Cleanser 29 ml | ₹91 | ₹89 |
| 109 | SignoraWare 32-piece dinner set | ₹1,235 | ₹3,004 |
| 19449 | Minara eyeshadow palette | ₹97 | ₹577 |

Title, description and price history were updated too. All 10 new and repriced pages return 200 with the right schema price.

## Already live, no price change

- #15883 Cello bowls, #17662 Head & Shoulders, #19570 to #19575 (Himalaya baby items and the Cantus trolley).
- #15349 Cetaphil lotion: no featured seller on Amazon, only "See All Buying Options" from ₹249. The deal page already says this.

## Skipped

- Milton Shine bottle (B07JQWP48X): unavailable.
- Attro lunch box and Cello coupon posts: search pages, not one product.
- GUESS, Puma, HRX, Highlander, Mast & Harbour, Lavie, Kotty, Milton, Sonata, smartwatches: category pages.
- Saffola oats, Jack & Jones T-shirt, Peter England: already handled in an earlier run.

## Audit

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals`, `/llms.txt`: all 200.
- Deals: 18,917 live, 530 expired, 0 pending, 0 live without a price or image.
- Posts: 3 on 26 December, 1 so far on 27 December. No post is missing a cover or SEO fields.
- Broadcast cursor 19583 (it was 19578 minutes earlier), newest deal 19597: the external job is moving.
- Unpushed commits before this report: 0.
