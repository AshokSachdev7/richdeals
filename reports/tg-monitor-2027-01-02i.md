# Telegram monitor · 2 January 2027 · 15:37 IST

One dispatch at 15:37:04. Previous report h ended with the morning checks. All 11 local jobs were present and expiry stayed at 9 January 15:05 IST.

## Sources

Read 12 configured groups through the richDeals Chrome profile. A second pass recovered older messages in two busy groups. The merged scan returned 100 messages beyond the prior local cursors, including 41 CoolzTricks, 42 SB Loots, 15 Dealzone and 2 Online Shopping Deals. The other eight showed no newer messages. Deal Dibba was missing in the sidebar and exact-ID search. Its public preview matched channel 1644986889. The latest entry was a generic loot post, with no qualifying new item.

Last observed message IDs for the four active feeds were 222764, 321361, 13975 and 7881 respectively. Deal Dibba preview ended at 6316.

## Published

| Live ID | Product ID | Merchant | Checked price |
| --- | --- | --- | ---: |
| 21204 | B07PXH9VS2 | Amazon | ₹385 |
| 21205 | B07VQYDWWF | Amazon | ₹182.34 |
| 21206 | B0GLZWKCNT | Amazon | ₹330 |
| 21207 | B0DJLMKSJY | Amazon | ₹105 |
| 21208 | B0DDY8L1HQ | Amazon | ₹199 |
| 21209 | B0F8R4Y8YF | Amazon | ₹576.60 |
| 21210 | B0H3Q8SSDR | Amazon | ₹1,299 |
| 21211 | SHOHHF65UZSGH2JZ | Flipkart | ₹3,479 |
| 21212 | MIXHG64AGE6ZDSM8 | Flipkart | ₹995 |
| 21213 | STCHQ8X8TV9RUZQE | Flipkart | ₹1,169 |

The two fractional prices are rounded to whole rupees in the price field and retained in the description. Verified Amazon ASIN, in-stock text and purchase control in Chrome. Verified Flipkart SKU, offer price, stock and visible price. Used the actual item price before conditional bank promotions. All ten merchant images returned JPEG and HTTP 200. Checked against the local seen array and the live database before insertion. Appended ten product IDs to the ignored local seen file.

The remote bulk endpoint rejected the local key with HTTP 401. The project API on localhost returned HTTP 201 and count 10. Verified LIVE status, product IDs, prices, images and affiliate URLs in the database. No credential changes. Corrected existing Crompton heater 21095 from ₹1,199 to ₹849 against ₹2,800 MRP without changing the slug.

Skipped the out-of-stock Gear duffel variant, price mismatches, unavailable buy boxes, unverified conditional offers, duplicate IDs, generic loot, multi-item messages and collection links. No affiliate fallback applied to other merchants.

## Verification and operations

All 11 affected public pages returned 200 with the expected price and sponsored nofollow links. IndexNow returned 200 for 14 URLs including home, offers and sitemap. Deals remain outside the guide sitemap.

Three posts today. No published post missing cover or SEO fields, no live deal missing price or image and zero pending review before the batch. Home, offers, blog, sitemap, feed and deals API all returned 200. About 39.9 GB free on C. No unpushed commits at start. Broadcast cursor matched DB max 21203 before ingestion. The scheduled broadcast posted five deals at 15:44 and advanced to 21208. Five remained behind DB max 21213. Next scheduled pass at 15:49 IST.
