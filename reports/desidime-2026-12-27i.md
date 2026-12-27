# DesiDime ingest 2026-12-27i (16:35 IST)

Sweep: 32 cards, 15 dropped by the title and store filter, 4 more dropped after resolving (2 gift vouchers, an Amazon Now listing, an Ajio sale hub), 13 resolved to a product. 2 are already in our database, 1 was rejected in the last 24 hours and 10 were new.
Result: 6 new deals, 1 repriced, 4 rejected. IndexNow: HTTP 200 for 10 URLs (7 deal pages plus 3 fixed paths). Bing: HTTP 200 for the 7 deal pages.

## Published

- #19774 Motul Petrol System Clean Plus 50 ml, Amazon, ₹125 (M.R.P. ₹215).
- #19775 Milton Pearl 1000 insulated casserole 860 ml, Amazon, ₹320 (M.R.P. ₹640).
- #19776 ApLiQ Kawaii wall-mounted organizer, set of 3, Amazon, ₹389 (M.R.P. ₹699). No ratings yet, which the page says.
- #19777 Signoraware Shake N Shake 500 ml, pack of 2, Amazon, ₹151 (page price ₹150.80, M.R.P. ₹389).
- #19778 Solimo non-stick grill pan with glass lid, Amazon, ₹712 (page price ₹711.71, M.R.P. ₹1,999). Rated 3.5 from 65 ratings.
- #19779 Milton Duo DLX 350 ml steel bottle, Myntra (InRDeals link), ₹410 (M.R.P. ₹820).

## Changed

- #4859 NIVEA Super 10 Youth serum lotion, Amazon: ₹206 to ₹150, 41% to 57% off, rating text updated to 3.9 from 56 ratings. Title, description and price history are updated, and the page cache was purged.

All 7 pages passed the live price and schema check.

## Repeats re-read on the product page

- #19711 Cello Diamond set of 18: still ₹477, in stock, 30% coupon still shown.

## Not published

- Pureit P15 B0HP9J5X4V: the card says ₹3,654, the product page says ₹4,912.85 with a ₹1,147 coupon. Rated 2.6.
- Teakwood backpack B0H98VRHW8: unavailable, no offer.
- LEXCORP travel bag pack of 2, JioMart: no price could be read on the page, and the claimed discount is 89%.
- Wipro 40W bulb, Flipkart: sold through Flipkart Minutes, so price and stock depend on location, and the price differs from the card.

## CEO audit

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- 19,062 deals live, 567 expired, 0 pending, 0 live without a price or image.
- Posts: 3 so far today, 3 yesterday. None is missing a cover or SEO title.
- Broadcast cursor 19778; newest deal is 19779, so any gap is this batch waiting for the next broadcast run.
- Session crons: 11 of 11 present. No unpushed commits before this report.
