# DesiDime ingest 2027-01-02g

Fired about 12:30 IST. Product pages read 12:38, pushed 12:43 IST.

**Result: 2 new deals live.** 33 cards discovered, 9 resolved, 3 already in DB, 1 rejected earlier, 5 fresh.

| # | Deal | Store | Price | MRP |
|---|---|---|---|---|
| #21202 | GOBOULT Saber Smart Watch, 1.43 inch AMOLED, BT Calling | Amazon | 2849 | 8999 |
| #21203 | boAt Energyshroom PB435 20000 mAh 35W Power Bank | Amazon | 1799 | 5499 |

Prices come from the live Amazon product pages, not the cards. The cards said 2,999 for the watch and 1,499 for the power bank.

## Not published

- B01LN5RJD6 True Elements Rolled Oats 1 kg: grocery rule.
- B0FM7QJGLT CADLEC Cruise_5 OTG 12 L: no price and no Add to Cart on the page.
- MSCH7DGB3GUY7X5Y Flipkart Evani Saffron Body Lotion 450 ml: product page not read, so not published.

## Freshness

Live check 2/2. IndexNow HTTP 200 for 5 URLs, Bing 200 for 2.

## CEO audit (12:47)

Home, /offers, /blog, /sitemap.xml, /feed.xml, /llms.txt and /api/deals all returned 200 (slowest 0.465960 s). Live 20231, expired 822, pending 0, null price 0, null image 0. Posts today 2 (target 2-3, CONTENT-SEO running now), none without cover or SEO fields. Broadcast cursor 21203, equal to the DB max. C: 40G free. Unpushed commits 0. Crons: not read this tick; last CronList read 07:07 IST, 11 of 11 present.
