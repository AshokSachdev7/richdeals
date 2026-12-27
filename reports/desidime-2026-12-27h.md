# DesiDime ingest 2026-12-27h (14:32 IST)

Sweep: 34 cards, 18 dropped by the title and store filter, 15 resolved to a product. 8 are already in our database, 1 was rejected in the last 24 hours and 6 were new.
Result: 5 new deals, 2 repriced, 1 coupon note fixed, 1 expired. IndexNow: HTTP 200 for 12 URLs (9 deal pages plus `/`, `/offers` and `/sitemap.xml`). Bing: HTTP 200 for the 9 deal pages.

## Published

- #19743 Savezone 900 ml single-wall steel bottle, Amazon, ₹187 (M.R.P. ₹799). Only 1 rating (3.0), which the page says.
- #19744 Kotton Candy baby cotton vest, Amazon, ₹51 (page price ₹50.50). No M.R.P. published: the listed ₹999 implies 95% off.
- #19745 Skullcandy Jib True 2 earbuds, Amazon, ₹2,558 (M.R.P. ₹9,999).
- #19746 Set of 4 Seasons EDP gift set, Myntra (InRDeals link), ₹220. No M.R.P. published: the listed ₹1,299 implies 83% off. Myntra lists the brand as Luxury Woman and the pack says Minara; the page says so.
- #19747 Havells Instanio Prime 25 L geyser, Flipkart, ₹8,609 (M.R.P. ₹15,390). DesiDime's ₹5,055 is after a coupon and card offers, so it is not our price.

## Changed

- #19106 NOVITA spin mop, Amazon: ₹747 to ₹672, 72% to 75% off.
- #19577 TCL P6L 55-inch TV, Flipkart: ₹32,999 to ₹39,599, 56% to 47% off. In stock, but not deliverable to our test pincode.
- #15431 Set Wet body spray, Amazon: still ₹99, coupon note corrected from 2% to 50%.
- #4742 boAt Stone 1200 Pro, Amazon: product page returns "Page Not Found" and there are no other offers, so it is now EXPIRED. It is not one of the pinned top 100 and no blog post links to it.

Both reprices include the title, description, steps and price history. All 9 pages passed the live price and schema check.

## Repeats re-read on the product page

In stock at the price we publish: #19468 TCL T6D ₹52,990, #19476 Beardo ₹455, #9319 Cello Chiller ₹479 (25% coupon matches). #19713 NIVEA was already expired and was not read again.

## Not published

- Barbie Nurse doll B0BMV1DGJN: the card says ₹199, the product page says ₹699.
- Laundry pods B0HVC762X2: rejected earlier today.

## CEO audit

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- 19,044 deals live, 553 expired, 0 pending, 0 live without a price or image.
- Posts: 3 so far today, 3 yesterday. None is missing a cover.
- Broadcast cursor 19747, same as the newest deal.
- Session crons: 11 of 11 present. No unpushed commits before this report.
