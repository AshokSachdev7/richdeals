# DesiDime ingest 2026-12-28e (08:37 IST)

Sweep: 32 cards. 16 dropped as junk or non-product, 16 resolved to a product: 6 already in the DB, 2 rejected in the last 24 h, 8 fresh.
Result: 8 new deals, 1 old price fixed. Page check ok 8/8 and 1/1. IndexNow HTTP 200 (12 URLs), Bing 200 (9 URLs).

## Published (ids 20086-20093, all Amazon, in stock)

| Deal | ASIN | Price | MRP | Off |
|---|---|---|---|---|
| Tribit StormBox Max speaker | B0H1RL5XJN | ₹11,499 | ₹17,999 | 36% |
| Crackles 3D puffy stickers, 6 sheets | B0CTFGB18D | ₹180 | not shown | - |
| VidaTeco 18-sheet micro-cut shredder | B0FLJ8MG9X | ₹9,999 | ₹21,000 | 52% |
| OWNAIR HEPA H13 air purifier (₹400 coupon box) | B0FRSZD5WB | ₹3,999 | ₹6,999 | 43% |
| JYX karaoke speaker, 2 mics | B0D4VJZ92V | ₹8,999 | ₹41,848 | 78% |
| Wipro Elato 7.5L air fryer | B0FGPTNQP2 | ₹7,460 | ₹15,000 | 50% |
| Asian Plastowares Joy Kit lunch box | B0H2LY8C5W | ₹118 | ₹359 | 67% |
| boAt Aavante Bar Orion soundbar | B0BBVBCL3F | ₹2,765 | not shown | - |

- MRP is left out where it implies 80% off or more (stickers ₹900, soundbar ₹21,990).
- DesiDime showed lower prices for the Tribit (₹9,449), VidaTeco (₹9,000), JYX (₹8,100) and Wipro (₹7,037). Those were not on the product pages, so we publish the listed price.
- The boAt soundbar had only 2 left in stock.

## Price fixed

- #19091 Borosil Klip-N-Store 800 ml, pack of 2: ₹641 to ₹1,399. One seller, no MRP shown, so the 50% off claim is gone. No blog post links it.

## Repeats re-read, no price change

- #20079 Frontech mouse ₹300, #20037 Samsung OLED ₹94,990, #19872 Lenovo ₹99,990, #19946 Kreme kadhai ₹3,616, #19947 Golden Surya stove ₹7,276.

## Not published

- c6d9fb5b87e2 JioMart, e63b2f770827 Instamart: rejected earlier, not re-read.
- Sale pages, UPI offers, quizzes, app promos, grocery.

## CEO audit

- Endpoints `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- LIVE 19,222, EXPIRED 721, PENDING 0. Null price 0, null image 0.
- Posts today: 2. No coverless or SEO-less posts.
- Broadcast cursor 20085, max deal id 20093: the 8 new deals wait for the external cron.
- All 11 session crons present. C: 40 GB free. No unpushed commits before this report.
