# DesiDime ingest, 1 Jan 2027 (j), 18:46 IST

**8 new deals live, 4 rejected.** Discovery ran at 18:32 and was not blocked: 33 cards, 14 resolved to a product, 1 already in the DB, 1 rejected in the last 24 hours, 12 fresh.

Amazon prices and stock were read from Amazon's mobile product page over HTTP, not in the logged-in browser tab.

## Published

| # | Deal | Store | Price | MRP |
|---|---|---|---|---|
| #21051 | Milton Venice Insulated Casserole Set of 3, Steel Inner, Grey | Amazon | 894 | 2235 |
| #21052 | HP 15 (2026) Laptop, AMD Athlon 7120U, 8 GB DDR5, 512 GB SSD | Amazon | 40890 | 108899 |
| #21053 | HP OmniBook 3 14-inch Laptop, Snapdragon X, 8 GB, 512 GB SSD | Amazon | 73990 | 139545 |
| #21054 | Zebronics MP100 Wired Dynamic Microphone, Cardioid | Amazon | 336 | 899 |
| #21055 | HP 15 (2026) Laptop, Ryzen 3 7335U, 8 GB DDR5, 512 GB SSD | Amazon | 41490 | 99999 |
| #21056 | HP OmniBook 5 16-inch OLED Laptop, Snapdragon X, 16 GB, 1 TB | Amazon | 85965 | - |
| #21057 | Sparnod STH-3004N Walking Pad Treadmill, Foldable Handrail | Amazon | 9499 | 39055 |
| #21058 | HP Victus Gaming Laptop, Ryzen 7 7445HS, RTX 4050, 16 GB | Amazon | 113990 | 306630 |

- DesiDime's prices for five laptops and the treadmill were after a bank card offer (39,765 Kotak, 70,490 Axis, 40,365 Kotak, 83,816 Axis, 8,550 HDFC, 111,141 Axis). We publish the product page price without the card offer.
- The Zebronics card said "Min Buy 2"; the product page shows no minimum quantity.
- The Sparnod treadmill has a Rs 500 clip coupon, recorded in the coupon note only.

## Rejected

- Sony SRS-XV800 (B0C29RGC8L): live price 35,989, card price 28,739 after an Axis offer. Gap too large.
- Flipkart rolled oats: grocery.
- Instamart Parachute shampoo: location-locked store.
- Digihaat 5-in-1 mobile accessories: store we do not take.

## Checks

- Live check: 8/8 pages return 200 with the right price.
- IndexNow: HTTP 200 (11 URLs). Bing: HTTP 200 (8 URLs).
- CEO audit (18:51): home, /offers, /blog, /sitemap.xml, /feed.xml, /llms.txt and /api/deals all returned 200 (slowest 0.53 s). Live 20,085, expired 823, pending 0, null price 0, null image 0. Posts today 3, none without cover or SEO fields. Broadcast cursor 21055 against max 21058, advancing. C: 40 GB free. Crons 11 of 11 (checked about 18:35).
