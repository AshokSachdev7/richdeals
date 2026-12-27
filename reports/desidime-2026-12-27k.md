# DesiDime ingest 2026-12-27k (20:35 IST)

Sweep: 33 cards, 17 dropped by the title and store filter, 3 more dropped after resolving, 13 resolved to a product. 4 were already in our database and 2 were rejected in the last 24 hours, which left 7 fresh candidates.
Result: 3 new deals, 1 repriced, 1 price re-confirmed. IndexNow: HTTP 200 for 8 URLs (5 deal pages plus 3 fixed paths). Bing: HTTP 200 for the 5 deal pages.

## Published

- #19848 Sleepwell Utsav pillow 27x17 in, Amazon, ₹364 (page price ₹363.77, M.R.P. ₹759). 4.3 from 16 ratings. The listing contradicts itself on the fill material, and our page says so.
- #19849 Lymio lightweight bomber jacket, green, Amazon, ₹749. Page M.R.P. ₹3,999 implies 81% off, so we left it out. 5% coupon mentioned separately. 3.8 from 2,617 ratings.
- #19850 Extendable roller base for washing machine, Amazon, ₹749 (M.R.P. ₹1,199). The card's ₹374 is after a 50% coupon, which we mention separately. 3.9 from 22 ratings.

## Changed

- #6855 Zista waterproof repair tape, Amazon: ₹179 to ₹159, 64% to 68% off. Title, description and price history are updated.
- #3221 Kwality corn flakes 800 g, Amazon: still ₹150. Added a price history row; the last one was from November.

No blog post links either page. The 3 new pages passed the live check, and the 2 changed pages show the right price after the page cache was purged.

## Repeats re-read on the product page

- #19417 Benetton jacket: still ₹1,999, 50% coupon still shown.
- #19711 Cello Diamond set of 18: still ₹477, 30% coupon still shown (the card's ₹333 is after the coupon).
- #9319 Cello Chiller: still ₹479, 25% coupon still shown (the card's ₹359 is after the coupon).

## Not published

- B01DIO6AXK: Amazon Now, Delhi and Gurugram only.
- Ludo set B0FP2P5K8R: rejected before.
- Weighing machine, Blinkit: location-locked, and the card says ₹232 while the page says ₹389.
- Candles, Digihaat: generic title and no structured price to verify.
- Bosch 90 cm chimney: the Buy Now link did not resolve to a store.
- French fries, JioMart: grocery, and the link goes to the homepage.

## CEO audit

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- 19,113 deals live, 587 expired, 0 pending, 0 live without a price or image.
- Posts today: 4 (the daily cap). 0 posts without a cover.
- Telegram broadcast cursor 19850, equal to the newest deal.
- Server disk 41% used, `rd-api` and `rd-web` online. Local C: 41 GB free.
- Session crons: 11 of 11 present. No unpushed commits before this report.
- Still open: #305 has two wrong price history rows from July (₹55 and ₹53). Deleting them needs the owner's OK.
