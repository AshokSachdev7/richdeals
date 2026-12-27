# Telegram deal monitor, 27 December 2026 (x), about 23:25 IST

3 new deals live (2 Amazon, 1 Flipkart). 2 live deals re-checked: prices unchanged, one MRP corrected.

## New deals (#19919 to #19921)

- ₹348 boldfit-digital-body-weighing-scale-180kg-b0btdl3r2k (no MRP shown: listed MRP implies 82% off)
- ₹396 ausk-mens-zip-neck-textured-t-shirt-beige-b0g4m1jvw3 (MRP ₹1,499, 74% off; a 2% coupon also appears on the page and is not included in the price)
- ₹13,861 luminous-solar-nxg-2350-24v-solar-inverter-invhmeczb285rgat (Flipkart, MRP ₹29,500, 53% off; "Buy at ₹11,890" is after offers, so it is not used)

## Live deals re-checked

- #7897 BoroPlus Soft Light cream 300 ml: price still ₹128. MRP is now ₹500 (we showed ₹435), so the page now says 74% off.
- #12798 Ant Esports AEKS100 kitchen scale: ₹189, unchanged.
- Both got a new price history row, as the last one was over 14 days old.

## Skipped

- Minimum order quantity 2: B0HL97N6NF wall soap dish (posted 83).
- Not single products: Palmonas B1G1 sale, three Myntra range posts, one men's polo sale, Being Human sale.

## Verification

- Bulk push returned 201, created 3. All 3 new and both edited pages verified live.
- Amazon control item B08CF3B7N1 read ₹171, as expected.
- IndexNow HTTP 200 for 8 URLs (5 deals, 3 hubs). Bing HTTP 200 for 5 URLs.

## Coverage

12 of 13 groups read, 11 new messages. Deal Dibba is not in the Telegram sidebar.

## CEO audit

- `/`, `/offers`, `/blog`, `/guides`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- 19,150 live deals, 621 expired; 0 live with a null price or image, 0 pending review. 354 deals added today.
- Posts today (IST): 4, the daily cap. 0 posts without a cover or SEO fields.
- Broadcast cursor 19879 against newest deal 19921: about 42 deals queued, mostly the last IFS batch. The cursor is moving (19874 at 23:22).
- Crons 11 of 11 present. No unpushed commits before this report. C: has 41 GB free.
- Still open: about 16,000 live Amazon deals have no price check in the last 14 days (earlier estimate, not recounted). SITEMON ticks work through them by clicks.
