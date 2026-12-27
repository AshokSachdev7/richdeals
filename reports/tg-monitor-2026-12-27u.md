# Telegram deal monitor, 27 December 2026 (u), about 20:10 IST

8 new deals live (3 Amazon, 5 Flipkart). 1 repost re-checked, price unchanged.

## New deals

- #19840 ₹225 helios-quick-shine-shoe-cleaner-wipes-80-b0gghss7p9 (34% coupon shown on the page, noted separately, not in the price)
- #19841 ₹99 mikram-womens-wide-leg-pinstripe-palazzo-pants-b0hxmfvx6c (listing's colour name and description disagree; our page says so)
- #19842 ₹9,249 samsung-24-inch-g3-curved-gaming-monitor-fhd-144hz-b0hjccjsj8
- #19843 ₹483 orient-electric-40w-round-b22-led-bulb-blbgevfh4w6uzfqb
- #19844 ₹790 orient-electric-12w-b22-led-bulb-pack-of-10-blbh7nfhh3rrkk53
- #19845 ₹1,680 orient-electric-50w-round-b22-led-bulb-pack-of-4-blbgevfhfzfa8uuw
- #19846 ₹861 bsb-home-printed-double-comforter-beige-multicolour-blagzay28pcyq3jd
- #19847 ₹549 wellcore-micronised-creatine-monohydrate-lemon-lime-149-g-pslhmdy862he8czw

The five Flipkart deals carry no MRP or discount, because the MRP could not be read reliably. Bulb pack sizes were confirmed on the product pages.

## Re-checked, unchanged

- #19817 SUGAR POP body wash: ₹99, MRP ₹199, 5% coupon still shown.

## Skipped

- Lakme Buy 1 Get 1 (two groups): coupon hub with several products.
- Amazon Now loot for Delhi and Gurugram: limited to those cities. Its 3 links were not resolved.

## Verification

- Bulk push returned 201, created 8. All 8 pages verified live, images HTTP 200.
- Amazon control item B08CF3B7N1 read ₹171, as expected.
- IndexNow HTTP 200 for 11 URLs (8 deals plus 3 hubs), Bing HTTP 200 for 8 URLs.

## Coverage

12 of 13 groups read, 10 new messages. Deal Dibba is not in the Telegram sidebar.

## CEO audit

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals`, `/llms.txt`: all 200.
- 19,110 live deals; 0 with a null price, 0 with a null image, 0 pending review.
- Posts today (IST): 4, the daily cap. 0 posts without a cover.
- Broadcast cursor 19839 against newest deal 19847: only this batch is waiting for the next broadcast run.
- Crons 11 of 11 present. No unpushed commits before this report. C: has 41 GB free.
- Still open: about 16,200 live Amazon deals have no price check in the last 14 days. SITEMON ticks work through them by clicks.
