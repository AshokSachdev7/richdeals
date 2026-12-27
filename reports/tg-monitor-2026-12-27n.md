# Telegram deal monitor, 27 December 2026 (n), about 13:27 IST

4 new deals live (#19738 to #19741), 1 expired, 1 repriced.

## New posts checked

| Item | Result |
|---|---|
| Pigeon Favourite 1.8 L kettle, Flipkart | Live, #19738, ₹499 (M.R.P. ₹1,345) |
| Bajaj DX 7 1000 W dry iron, Flipkart | Live, #19739, ₹799 (M.R.P. ₹1,620) |
| VENSWISE 2 L water bottle, Flipkart | Live, #19740, ₹165. M.R.P. ₹1,199 left out (over 80% off) |
| Oswal men thermal set, Flipkart | Live, #19741, ₹301 checked on size 85. M.R.P. ₹1,579 left out (over 80% off) |
| NIVEA Luminous face wash 50 ml, B0DQYF6DQD | Already live as #19713 at ₹66. That offer is gone: no featured offer, other sellers from ₹99. Marked expired |
| Teakwood backpack, B0H98VRHW8 | Rejected, currently unavailable |
| Barbie Nurse doll, B0BMV1DGJN | Rejected, posted at ₹199, lowest live price ₹699 |
| Anjeer 1 kg, B0HWDZP71V | Rejected, grocery, seen before |
| SB Loots 320733, 320737, 320738 | Rejected, multi-product or search and category links |

## Existing deal corrected

#1538, Pigeon Favourite 1.5 L kettle: the title said ₹349 while the price field said ₹499. Flipkart shows ₹479 (M.R.P. ₹1,195, 60% off). Title, description, steps and price now agree, and a price history row was added. The slug is unchanged, so it still contains "349".

## Verification

- All four new prices were read on the Flipkart product page: structured data in stock, Add to cart present.
- Images were viewed and match the products.
- The four new pages passed the live page and schema check (4 / 4).
- The expired page shows Discontinued, and #1538 shows ₹479, both on the bare URL after a cache purge.
- IndexNow returned 200 for 9 URLs and Bing returned 200 for 6.

## Coverage

12 of 13 groups were visible in the sidebar. Deal Dibba was not listed, so it was not scanned. The seen list went from 7,766 to 7,773 entries.

## CEO audit (13:26 IST)

- Endpoints: 7 of 7 return 200.
- Deals: 19,043 live, 548 expired, 0 pending, 0 live with a null price or image.
- Posts: 3 today, 3 on 26 December, 579 total, 0 without a cover.
- Broadcast cursor 19722, newest deal 19741. The cursor is advancing (19712 at 13:19).
- Crons: 11 of 11 present. Unpushed commits before this report: 0.

## Open

- #2901 (Timex) and #2564 (Conscious Chemist) were unavailable this morning. Re-check on 28 December and expire them if nothing has changed.
- Older live deals can carry a price in the title that differs from the price field, as #1538 did. A database-wide check is worth one tick.
