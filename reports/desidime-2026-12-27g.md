# DesiDime ingest 2026-12-27g (12:33 IST)

Sweep: 36 cards, 17 dropped by the title and store filter, 14 resolved to a product. 8 are already in our database and 6 were new.
Result: 3 new deals, 1 repriced. IndexNow: HTTP 200 for 7 URLs (4 deal pages plus `/`, `/offers` and `/sitemap.xml`). Bing: HTTP 200.

## Published

- #19710 TrustBasket 6 inch round plastic pots, set of 12, Amazon, ₹312 (M.R.P. ₹601).
- #19711 Cello Diamond PET container set of 18, Amazon, ₹477 (M.R.P. ₹1,090). DesiDime's ₹333 is after a 30% coupon, so the coupon is a note and not our price.
- #19712 ASUS Vivobook S16 (2026), Ryzen AI 5 330, Amazon, ₹1,09,990 (M.R.P. ₹1,86,990). DesiDime's ₹98,990 needs a bank card.

## Changed

- #19577 TCL P6L 55-inch TV, Flipkart: ₹29,999 to ₹32,999, 60% to 56% off, with title, description, steps and price history updated. The page now shows ₹29,999 only as an EMI offer price. No blog post links to this deal.

All 4 pages passed the live price and schema check.

## Repeats re-read on the product page

In stock at the price we publish: #773 Cello Modulock ₹525, #19468 TCL T6D ₹52,990, #19403 Cetaphil bar ₹380, #1489 iPhone 16 ₹71,999, #9319 Cello Chiller ₹479. The coupon notes on #773 (30%) and #9319 (25%) match the pages.

#14234 Livon ₹449 and #15431 Set Wet ₹99 were read about half an hour earlier in the Telegram tick and not again here.

## Not published

- "15 pack" laundry pods B0HVC762X2: no brand, no ratings.
- Lotto Hoop Star shoes B0FL2MMMGN: no price or buy button.
- Third Quadrant shirt B0D2PFV7PD: 4 left, 3.2 out of 5, M.R.P. implies 86% off.
- BHIM and Delete app installs, Lakmé Salon campaign: not products.

## CEO audit

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- 19,023 deals live, 539 expired, 0 pending, 0 live without a price or image.
- Posts: 2 so far today, 3 yesterday. None is missing a cover or SEO fields.
- Broadcast cursor 19709, newest deal 19712: the 3 new deals are waiting for the next broadcast run.
- Session crons: 11 of 11 present. No unpushed commits before this report.
