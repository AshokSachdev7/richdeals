# DesiDime ingest 2027-01-02b

Fired about 02:29 IST. Discovery 02:31, pushed 02:39 IST.

**Result: 6 new deals live.** 31 cards discovered, 11 resolved to a product, 1 already in the DB at our price, 1 rejected on an earlier tick, 9 fresh.

| # | Deal | Store | Price | MRP |
|---|---|---|---|---|
| #21172 | DOMO Slate SL39 4G Tablet, 10.1-inch, 4GB RAM, 32GB | Amazon | 7549 | 24990 |
| #21173 | Milton Hector 1000 PET Water Bottle 1 Litre, Set of 2, Blue | Amazon | 140 | 600 |
| #21174 | Circle Eliminator X5 Mid-Tower Gaming Cabinet, Black | Amazon | 3423 | 9990 |
| #21175 | Ratna's Business 5 in 1 Deluxe Board Game with Coins | Amazon | 279 | 500 |
| #21176 | Aura 25 m 80 LED String Lights, Green | Myntra | 154 | - |
| #21177 | Mufti Men Solid V-Neck Cardigan, Khaki | Myntra | 971 | 3599 |

Prices are the live product-page prices read at 02:36. The Circle Eliminator X5 card said ₹3,081; the live sticker price of ₹3,423 was used. The Aura LED lights MRP (₹999) was left out because it implies 80% off or more.

## Not published

- B00I4SIAR0 TYNOR abdominal belt, ₹575: medical support item in one size.
- Reliance Digital UltraProlink UM1136 80W charger: product page not read, price not verified.
- BigBasket Joyo laundry basket: location-dependent store, product page not read.

## Freshness

Live check 6/6. IndexNow HTTP 200 for 9 URLs, Bing 200 for 6.

## CEO audit (02:40)

Home, /offers, /blog, /sitemap.xml, /feed.xml, /llms.txt and /api/deals all returned 200 (slowest 0.48 s). Live 20,205, expired 822, pending 0, null price 0, null image 0. Posts today 1, none without cover or SEO fields. Broadcast cursor 21171 against DB max 21177; it had caught up by 02:51. C: 40 GB free. Unpushed commits 0. The cron list was not read in this tick.
