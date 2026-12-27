# DesiDime ingest 2026-12-27e (08:35 IST)

Sweep: 35 cards, 20 dropped by the title filter, 15 resolved to a product. 10 are already in our database, 2 were rejected in the last 24 hours and 3 were new. The first run read 0 cards from `/new`; a rerun read both pages.
Result: 1 new deal, 1 repriced, 1 expired. IndexNow: HTTP 200 for 6 URLs (3 deal pages plus `/`, `/offers` and `/sitemap.xml`).

## Published

- #19654 Revlon Touch & Glow Micellar Cleansing Water 100 ml, Amazon, ₹299 (M.R.P. ₹599). DesiDime shows ₹290, which is the price after a 3% coupon. We publish the page price and mention the coupon separately.

## Changed

- #19196 infant cotton langots, Flipkart: ₹249 to ₹260, with title, discount, steps and price history updated.
- #19600 Club York cardigan, Myntra: sold out, set to EXPIRED. The page stays live with the expired banner.

The new and repriced pages show the right price in the visible copy and in the schema. The cardigan page shows as expired.

## Repeats re-read on the product page

In stock at the price we publish: #19577 TCL P6L ₹29,999, #19468 TCL T6D ₹52,990, #19403 Cetaphil bar ₹380, #1489 iPhone 16 ₹71,999, #19487 MELVIS bag ₹272, #19609 selfie stick ₹202, #19601 Spotzero mop ₹499, #19599 Aeroguard AP 400 ₹8,499 (DesiDime's ₹6,380 is not the page price).

## Not published

- tu casa Whiotto wall light (B08D41NJQC), ₹151: the listing describes a white light, but the photo shows a blue shade. A tu casa wall light was rejected for the same reason in the 12-27b deal sweep.
- Head HG-29 girls polo (B07SC3S1PM): currently unavailable.
- Atomberg Ameza fan (Instamart) and Hindflame cooktop (Myntra): rejected in the last 24 hours, not re-read.

## CEO audit

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- 18,971 deals live, 533 expired, 0 pending, 0 live without a price or image.
- Posts: 2 so far today, 3 yesterday. None is missing a cover or SEO fields.
- Broadcast cursor 19653, newest deal 19654: only the Revlon deal is waiting for the next broadcast run.
- Session crons: 11 of 11 present. No unpushed commits before this report.
