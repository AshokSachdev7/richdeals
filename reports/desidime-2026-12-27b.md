# DesiDime ingest 2026-12-27b (02:33 IST)

Sweep: 18 cards, 6 dropped as junk, 10 resolved to a product. The homepage gave the script 0 cards; a manual refetch showed 20 cards, all junk, repeats or Zepto.
Result: 4 deals live, 0 repriced, 9 repeats re-read with no change. IndexNow HTTP 200 for 7 URLs.

## Pushed live

| Deal | Price | MRP | Store |
|---|---|---|---|
| Mamaearth Vitamin C Oil-Free Face Moisturizer 80 g | ₹160 | ₹319 | Amazon |
| Eureka Forbes Aeroguard AP 400 Smart Air Purifier | ₹8,499 | ₹14,299 | Flipkart |
| Club York Men's Zip Cardigan (Maroon & White) | ₹224 | not shown | Myntra |
| Spotzero by Milton Fresh Flow Square Spin Mop Set | ₹499 | ₹1,200 | Myntra |

Notes: page prices are published. DesiDime showed lower prices for the air purifier (₹6,380), the mop (₹405) and the moisturizer (₹156); none of these was the page price. The cardigan page claims a ₹2,199 MRP (90% off), which is not believable, so it is left out. Only sizes L and XL were listed.

## No change

#19576 Tower kadai, #19577 TCL P6L 55-inch, #19578 Hisense E75Q 65-inch, #19468 TCL T6D 65-inch, #5380 Acerpure air purifier, #9319 Cello ice pack, #5607 Cocosutra drinking chocolate, #19403 Cetaphil bar, #1489 iPhone 16.

## Rejected

- Atomberg Ameza fan: Instamart, location-locked, price not readable.
- Vijay Sales Apple Days: sale page, not a product.
- One Cocosutra card: its redirect returned 403.

## Filter fix

The grocery filter matched "oil" inside "Oil-Free", so the Mamaearth moisturizer was dropped. `ingest-common.mjs` now ignores "oil" when "free" follows it. Cooking oil is still blocked.

## CEO audit (02:32 IST)

- Home, offers, blog, sitemap, feed, deals API and llms.txt all return 200.
- 18,921 deals live, 0 pending, 0 with a null price or image.
- 0 posts without a cover. 1 post so far today, 3 yesterday.
- Broadcast cursor 19597, newest deal 19601: only this batch is waiting for the next broadcast run.
