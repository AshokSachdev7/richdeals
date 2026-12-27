# DesiDime ingest 2026-12-28a (00:33 IST)

Sweep: 29 cards. 20 dropped by the title/store filter, 6 resolved to a product, 2 of those already in the DB, 1 rejected within the last 24 h, 3 fresh.
Result: 1 new deal, 1 repriced, 3 expired. IndexNow HTTP 200 (8 URLs), Bing 200 (5 URLs).

## Published

- #19925 Cello Fitbe flip cap water bottle 1000 ml, Black Blue (Amazon B0DZCWLP31): ₹283, MRP ₹599, 53% off, in stock, 3.9 from 234 ratings. Page check ok 1/1.

## Changed

- #19528 Calvin Klein Defy EDT 100 ml (Myntra 15497572): ₹3,917 to ₹3,724, MRP ₹6,995 to ₹6,650, still 44% off. History row added. The card's ₹2,936 is not shown on the product page.
- #2901 Timex B0BQM3JPV1: expired, unavailable.
- #2564 Conscious Chemist under-eye B0CS6QCFH1: expired, unavailable.
- #4171 Wild Stone Edge (Flipkart PERHEPNZUZJZRYSF): expired, only "Notify Me" on the page.

The three expired deals are in the top-100 pin set and stay pinned (16 expired pins now). No blog post links any of the four changed deals. All four pages checked after the cache purge: ok 4/4.

## Repeats re-read on the product page

- #19872 Lenovo IdeaPad Slim 3 Gen 11: ₹99,990, in stock, unchanged.

## Not published

- B0CM6JPSJZ "Women Fashion Vest": 2 left, the page describes a kurta set, MRP implies 92% off.
- 0fb9a39a6693 Digihaat jute rug: stock and delivery cannot be confirmed without an address, non-returnable.
- Pureit P25 geyser: already published as #19924.
- Amazon FunZone page and Flipkart watches hub: not single products.
- Instamart gold coin: rejected earlier.

## CEO audit

- Endpoints `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals`: all 200.
- LIVE 19,142, EXPIRED 633, PENDING 0. Null price 0, null image 0.
- Posts today: 0 (day just started; CONTENT-SEO tick is next). No coverless or SEO-less posts.
- Broadcast cursor 19924, max deal id 19925: only this tick's new deal is waiting for the external cron.
- Session crons 11 of 11. C: 41 GB free. No unpushed commits before this report.
