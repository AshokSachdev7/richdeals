# DesiDime ingest 2026-12-27f (10:36 IST)

Sweep: 35 cards, 13 dropped by the title and store filter, 18 resolved to a product. 7 are already in our database and 11 were new.
Result: 5 new deals, 1 repriced. IndexNow: HTTP 200 for 9 URLs (6 deal pages plus `/`, `/offers` and `/sitemap.xml`).

## Published

- #19687 Frenchware 1 litre steel water bottle, Amazon, ₹199. The page M.R.P. of ₹1,049 implies 81% off, so we do not publish it.
- #19688 Cablet 3-socket extension board 1500 W, Amazon, ₹260 (M.R.P. ₹620).
- #19689 Milton Insignia 2000 casserole 1900 ml, Amazon, ₹645 (M.R.P. ₹1,290).
- #19690 Billion Thunder 80 soundbar, Flipkart, ₹2,499 (M.R.P. ₹11,999). The lower ₹2,374 needs a bank card, so it is not our price.
- #19691 Kratos KR E02 wired earphone, Reliance Digital through Cuelinks, ₹49. The page M.R.P. of ₹599 implies 92% off, so we do not publish it. The page calls it a limited time offer.

## Changed

- #3975 Amazon Basics 1600W induction cooktop: ₹1,362 to ₹1,361, with description and price history updated.

All 6 pages passed the live price and schema check.

## Repeats re-read on the product page

In stock at the price we publish: #18163 Portronics Bridge X ₹59, #19403 Cetaphil bar ₹380, #1489 iPhone 16 ₹71,999, #9319 Cello Chiller ₹479, #19577 TCL P6L ₹29,999, #19468 TCL T6D ₹52,990. DesiDime's lower figures for the iPhone, the Cello bottle and both TCL TVs are not the page price; for the TVs they are after bank and EMI offers, and for the bottle after a 25% coupon.

## Not published

- ABC "Gasio" digital watch (Flipkart), ₹223: looks like a Casio copy, 3.3 out of 5, seller new to Flipkart.
- Shrisyamen watch (Flipkart): minimum order of 3 and the colour is out of stock.
- Cello Dazzle dinner set (Flipkart): page price ₹1,998, not ₹1,438, and not deliverable at the tested location.
- Miss & Chief toy cars (Flipkart): out of stock.
- Instamart jaggery (grocery), Jio plan (recharge), Havells smart plug B0GW83NLJW (rejected before).

## CEO audit

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- 19,003 deals live, 538 expired, 0 pending, 0 live without a price or image.
- Posts: 2 so far today. None is missing a cover or SEO fields.
- Broadcast cursor 19686, newest deal 19691: the 5 new deals are waiting for the next broadcast run.
- Session crons: 11 of 11 present. No unpushed commits before this report.
