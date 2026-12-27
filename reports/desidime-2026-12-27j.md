# DesiDime ingest 2026-12-27j (18:36 IST)

Sweep: 34 cards, 14 dropped by the title and store filter, 2 more dropped after resolving (a BHIM app link, and a Head & Shoulders card whose Buy Now link did not resolve to a store), 18 resolved to a product. 6 are already in our database, 1 was rejected in the last 24 hours and 11 were new.
Result: 8 new deals, 1 repriced, 1 page corrected, 3 rejected. IndexNow: HTTP 200 for 13 URLs (10 deal pages plus 3 fixed paths). Bing: HTTP 200 for the 10 deal pages.

## Published

- #19809 Colors Queen Airbrush Foundation 55 ml, Amazon, ₹113 (page price ₹112.59). Page M.R.P. ₹599 implies 81% off, so we left it out. 3.5 from 13 ratings.
- #19810 Clazkit steel bottle 1000 ml, set of 2, Amazon, ₹381 (page price ₹380.72, M.R.P. ₹1,400). 3.6 from 4 ratings.
- #19811 Amazon Basics 3 ply toilet paper, 9 rolls, Amazon, ₹172. Page M.R.P. ₹2,199 implies 92% off, so we left it out.
- #19812 E-COSMOS single wall steel bottle 1000 ml, Amazon, ₹199 (M.R.P. ₹799). The card's ₹179 is after a 10% coupon, which we mention separately.
- #19813 MillionHz PhotonMax 100W Type-C cable, Amazon, ₹409 (M.R.P. ₹599), 5% coupon mentioned separately.
- #19814 Puma Leadcat 2.0 slides, Myntra (InRDeals link), ₹999 (M.R.P. ₹2,499).
- #19815 Handicraft Palace merino wool muffler, Myntra (InRDeals link), ₹405 (M.R.P. ₹920).
- #19816 Eureka Forbes Smart 500 air purifier, Croma (Cuelinks link), ₹18,999 (M.R.P. ₹28,000). The card's ₹18,049 is after a 5% bank offer. Croma's structured data still says ₹21,999; we used the price shown to buyers on the page.

## Changed

- #16485 TAG Gamerz Aurora cabinet, Amazon: ₹4,157 to ₹4,756, 75% to 71% off. Title, description and price history are updated. No blog post links it.
- #653 PrettyKrafts tissue box cover, Amazon: still ₹74. The page now says the minimum order is 2, the 81% off claim is gone, and it has a new price history row (the last one was from July).

All 10 pages passed the live price and schema check. The page cache was purged for the two changed pages.

## Repeats re-read on the product page

- #19599 Aeroguard AP 400, Flipkart: still ₹8,499, in stock. The card's ₹6,380 is not the page price; Flipkart shows ₹7,604 with offers applied.
- #19711 Cello Diamond set of 18: still ₹477, 30% coupon still shown.
- #9319 Cello Chiller: still ₹479, 25% coupon still shown.
- #1603 Fiama: not re-read here; repriced to ₹180 in the Telegram tick just before this one.

## Not published

- Mila Beaute lip gloss B0DK5PQRXZ: minimum order quantity 2.
- Mila Beaute compact B0FWJY8F42: the card says ₹123, the product page says ₹298.
- Kalyan 1 g gold coin, Instamart: location-locked, and the price moves daily.

## CEO audit

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- 19,094 deals live, 572 expired, 0 pending, 0 live without a price or image.
- Posts: 3 so far today, 3 yesterday. None is missing a cover or SEO title.
- Broadcast cursor 19808; newest deal is 19816, so the gap is this batch waiting for the next broadcast run.
- Server disk 41% used, rd-api and rd-web online. Session crons: 11 of 11 present. No unpushed commits before this report.
