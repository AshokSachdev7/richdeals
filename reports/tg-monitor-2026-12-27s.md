# Telegram deal monitor, 27 December 2026 (s), about 18:05 IST

3 new deals live, 1 existing deal repriced.

## New posts checked

| Item | Result |
|---|---|
| Big Red rock crawler remote control car (B0H3PXC6VC) | New, #19806, ₹699, M.R.P. ₹1,299 (46% off) |
| Sofy Bodyfit Pro pads XL, 54 pads (B07Y8SJPHL) | New, #19807, ₹239, M.R.P. ₹370 (35% off) |
| Milton Venice casserole set of 3 (B09J14QVLW) | New, #19808, ₹899, M.R.P. ₹1,795 (50% off) |
| Fiama Blackcurrant & Bearberry shower gel 750 ml (B098LR2L3K) | Already live as #1603, price was out of date |
| New Year party items at ₹5 (Flipkart Minutes) | Rejected, location-locked promo with several products |
| "Loot 9" desk calendar | Rejected, Amazon search page |

## Existing deal corrected

- #1603 Fiama shower gel: ₹250 to ₹180, M.R.P. ₹749 (76% off). The title also carried an older ₹235 price. Title, description and image were rewritten, and a price history row was added. The URL is unchanged. No blog post links this deal.

## Verification

- Bulk push returned 201, created 3. Live page check passed 4/4.
- Amazon control item B08CF3B7N1 read ₹171, as expected.
- IndexNow HTTP 200 for 7 URLs (4 deals and 3 standard paths). Bing HTTP 200 for 4 URLs.

## Coverage

12 of 13 groups read. Deal Dibba is not in the Telegram sidebar.

## CEO audit (18:05 IST)

- Endpoints: /, /offers, /blog, /sitemap.xml, /feed.xml, /api/deals and /llms.txt all return 200.
- Deals before this push: 19,083 live, 572 expired, 0 pending. Live deals without a price or image: 0.
- Posts: 579, none without a cover or SEO fields. Per day, 24 to 27 December: 3, 2, 3, 3.
- Broadcast cursor 19805, newest deal 19808; the 3 new deals go out on the next broadcast run.
- Session crons: 11 of 11. Unpushed commits before this report: 0. Server disk 41%, both pm2 processes online.

## Open

- #305 has two wrong price history rows from July (₹55 and ₹53). They are production data, so they were left in place; deleting them needs the owner's approval.
- #2901 Timex, #2564 Conscious Chemist and #4171 Wild Stone Edge: re-read on 28 December and expire them if still unavailable.
