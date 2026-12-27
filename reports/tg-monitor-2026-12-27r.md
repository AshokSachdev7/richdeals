# Telegram deal monitor, 27 December 2026 (r), about 17:20 IST

6 new deals live, 4 existing deals repriced, 1 re-verified, 2 blog posts corrected.

## New posts checked

| Item | Result |
|---|---|
| Solimo airtight glass containers, set of 3, 840 ml (B07PD4BYY5) | New, ₹341, M.R.P. ₹1,370 (75% off) |
| AGARO HD1177 1000W hair dryer (B0CJNRGVGH) | New, ₹599, M.R.P. ₹849 (29% off) |
| Storite key name tags, pack of 50 (B0DB7KQXDL) | New, ₹199, M.R.P. ₹799 (75% off) |
| Orient Grace Pro 20W tube light, pack of 10 (Flipkart) | New, ₹1,468, M.R.P. ₹2,398 (39% off) |
| Orient Grace Pro 24W tube light, pack of 20 (Flipkart) | New, ₹3,208, M.R.P. ₹9,600 (67% off) |
| Orient Grace Delite 36W tube light, pack of 8 (Flipkart) | New, ₹1,957, M.R.P. ₹2,999 (35% off) |
| Milton (#19750), Saffola (#19569), Havells dryer (#12642) | Already live, prices match |
| Parachute shampoo 1 L (Myntra 40567499) | Rejected, out of stock |
| Milk peda (B0F3NHYBKV) | Rejected, grocery, already expired as #1609 |
| Pureit P15 filter, neck pillow (Flipkart) | Rejected, on the reject list |
| Ajio Rio link | Rejected, category page |

The Telegram prices for the tube lights (₹1,394, ₹3,047, ₹1,859) needed a bank offer, so the pages use the normal Flipkart price.

## Existing deals corrected

- #305 Orient Enamour Classic Pro 15 L: ₹6,099 to ₹5,699, M.R.P. ₹10,999 (48% off).
- #5627 Orient Enamour Classic Pro 25 L: ₹6,199 to ₹6,599, M.R.P. ₹12,090 (45% off).
- #12119 Orient Aura Rapid Pro 5.9 L: ₹3,299 to ₹3,099 (61% off).
- #6563 CELLO glass lunch box: ₹899 to ₹845 (60% off). The page also shows a 25% coupon, listed as a note and not included in the price.
- #2287 DiSano peanut butter: ₹200 re-verified. Removed an unsupported "cheapest protein per rupee" claim.
- Blog: Orient Aura price in `instant-vs-storage-geyser-which-to-buy-india` changed from ₹3,599 to ₹3,099; Havells price in `bldc-vs-normal-hair-dryer-which-to-buy-india` changed from ₹699 to ₹697.

Each of the 5 deals got a price history row.

## Verification

- Bulk push returned 201, created 6. New pages passed the live check 6/6, corrected deals 5/5 on their normal URLs. Both posts show the new prices.
- Amazon control item B08CF3B7N1 read ₹171, as expected.
- IndexNow HTTP 200 for 14 URLs (11 deals and 3 standard paths) and for the 2 posts. Bing HTTP 200 for 13 URLs.

## Coverage

12 of 13 groups read. Deal Dibba is not in the Telegram sidebar.

## CEO audit (17:20 IST)

- Endpoints: /, /offers, /blog, /sitemap.xml, /feed.xml, /api/deals and /llms.txt all return 200.
- Deals: 19,083 live, 572 expired, 0 pending. Live deals without a price or image: 0.
- Posts: 579, none without a cover or SEO fields. Per day, 24 to 27 December: 3, 2, 3, 3.
- Broadcast cursor 19794, newest deal 19805; the 6 new deals go out on the next broadcast run.
- Session crons: 11 of 11. Unpushed commits before this report: 0. Server disk 41%, both pm2 processes online.

## Open

- #305 has two wrong price history rows from July (₹55 and ₹53). They are production data, so they were left in place; deleting them needs the owner's approval.
- #2901 Timex, #2564 Conscious Chemist and #4171 Wild Stone Edge: re-read on 28 December and expire them if still unavailable.
