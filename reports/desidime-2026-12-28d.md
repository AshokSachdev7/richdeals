# DesiDime ingest 2026-12-28d (06:33 IST)

Sweep: 28 cards. The script resolved 9 to a product: 5 already in the DB, 3 rejected in the last 24 h, 1 fresh (held back by the script for price drift, then checked by hand).
Result: 1 new deal. Page check ok 1/1. IndexNow HTTP 200 (4 URLs), Bing 200 (1 URL).

## Published

- #20037 Samsung Vision AI 55-inch OLED 4K TV, 2026 Edition (Flipkart TVSHMHKP2KQJZVXK): ₹94,990, MRP ₹1,38,900, 32% off, in stock. The card's ₹73,606 is not the listed price; the page shows "Buy at ₹74,090" only after offers, so we publish ₹94,990.

## Repeats re-read on the product page, no price change

- #19946 Kreme kadhai set: ₹3,616 (₹809 coupon box).
- #19947 Golden Surya 4-burner stove: ₹7,276 (₹1,477 coupon box).
- #19948 HomeWiz fridge container: ₹135.
- #19949 Lenovo Legion Pro 7: ₹4,59,990.
- #19961 Godrej 183L fridge: ₹12,990.
- #19872 Lenovo IdeaPad Slim 3 (Flipkart): ₹99,990.
- #19950 Haier H5G 55-inch TV (Flipkart): ₹42,990.

Coupons were seen but not applied at checkout, so our prices stay at the listed price.

## Not published

- B0GXKKRVZJ Samsung S85H OLED (Amazon): still unavailable.
- c6d9fb5b87e2 JioMart, 72c57447f24e TataCliq: rejected earlier, not re-read.
- Rest: quizzes, app promos, UPI offers, sale pages, grocery.

## CEO audit

- Endpoints `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- LIVE 19,190, EXPIRED 697, PENDING 0. Null price 0, null image 0.
- Posts today: 1 (next CONTENT-SEO tick 06:39). No coverless or SEO-less posts.
- Broadcast cursor 20021, max deal id 20037: the rest wait for the external cron.
- All 11 session crons present. C: 40 GB free. No unpushed commits before this report.
