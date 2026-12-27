# DesiDime ingest 2026-12-28b (02:33 IST)

Sweep: 30 cards. 18 dropped by the title/store filter, 8 resolved to a product, 1 of those already in the DB, 7 fresh. One dropped card (Haier TV) was resolved by hand.
Result: 5 new deals. Page check ok 5/5. IndexNow HTTP 200 (8 URLs), Bing 200 (5 URLs).

## Published

- Lenovo Legion Pro 7, Core Ultra 9 / RTX 5080 (Amazon B0HF83719P): ₹4,59,990, MRP ₹7,55,890, 39% off. The card's ₹4,36,991 is not shown on the product page.
- Haier H5G 55-inch 4K Google TV (Flipkart TVSHQWKDFWCCRV8F): ₹42,990, MRP ₹59,990, 28% off.
- Golden Surya Splendor 4-burner stove (Amazon B0DWX39VM5): ₹7,276, MRP ₹10,598, 31% off. Coupon box seen, noted without a figure.
- Kreme ceramic kadhai set 24/26 cm (Amazon B0GY8H3F54): ₹3,616, MRP ₹9,655, 63% off. Coupon box seen, noted without a figure.
- HomeWiz 6-grid fridge container (Amazon B0GY5QMQ6Y): ₹135. MRP left out, it implies 86% off.

## Repeats re-read on the product page

- #19872 Lenovo IdeaPad Slim 3: ₹99,990, in stock, unchanged. The card's ₹79,990 is a post-offer price.

## Not published

- B0GXKKRVZJ Samsung S85H OLED: unavailable, no seller under all offers.
- c6d9fb5b87e2 JioMart Finish tablets: unavailable.
- 72c57447f24e TataCliq Westside sale: not a single product.
- BHIM app promos and a Myntra Crocs listing code: not products.

The first three are logged in `data/dd-rejected.json`.

## CEO audit

- Endpoints `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals`, `/llms.txt`: all 200.
- LIVE 19,140, EXPIRED 660, PENDING 0. Null price 0, null image 0.
- Posts today: 1 (next CONTENT-SEO tick 06:39). No coverless or SEO-less posts.
- Broadcast cursor 19945, max deal id 19950: this tick's 5 deals wait for the external cron.
- C: 41 GB free.
