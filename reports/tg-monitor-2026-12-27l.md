# Telegram deal monitor 2026-12-27l (11:04 IST)

**0 new deals, 1 existing deal repriced (#13189, ₹293 → ₹265). Three groups posted since the last scan (10:03 IST).**

## New posts checked

| Group | Time | Post | Result |
|---|---|---|---|
| CoolzTricks | 10:58, 11:03 | B0CWS29GZ2, Maybelline Sunkisser 09 | Already live as #13189. Repriced ₹293 → ₹265, M.R.P. ₹699 (62% off) |
| CoolzTricks, SB Loots | 10:37, 10:38 | "119" → B0GVP1D3LM, Zurity cropped jacket | Rejected: ₹269.64 on the page, not ₹119, and an M.R.P. implying 93% off |
| CoolzTricks | 10:39 | "357" → B0DJM7MD2P, Cello Kidzbee | Already live as #14266 at ₹358; page shows ₹357.76 |
| CoolzTricks | 10:39 | "204" → B0F1424RSH, Kobo top | Rejected: ₹1,375 on the page, 1 left |
| CoolzTricks | 11:03 | B0HFKKRLX1, Livon shampoo 1 L | Already live as #14234 at ₹449, unchanged |
| ONLINE SHOPPING DEALS | 10:28 | "₹381" → B0764M9QVV, Head & Shoulders 1 L | Already live as #9789 at ₹381, but not buyable at that price now (see Open) |
| SB Loots | 10:32 | B0HP9DQ7ST, Pureit P25 | Rejected: no price or buy button |
| SB Loots | 10:48 | B07G75YX15, Kwality Corn Flakes 800 g | Already live as #3221 at ₹150, unchanged |
| SB Loots | 11:01 | B0D314FYDY, Dabur Fem Fruity Squash handwash 1.5 L | Skipped: ₹118.01 and in stock, but low-ticket personal care, rejected before. The Floral Bouquet variant is live as #1409 and still ₹129 |

Myntra Wildcraft and Paragon posts were category links and were skipped. All prices are from the Amazon product pages.

## Verification

- #13189: title, description, steps, discount and price history updated. The live page shows ₹265 in the schema; ₹293 remains only in the price history section. No blog post links to it.
- IndexNow: HTTP 200, 4 URLs (1 deal and 3 hub paths). Bing: HTTP 200.

## Coverage

- Opened: CoolzTricks, SB Loots, ONLINE SHOPPING DEALS.
- Sidebar only, nothing newer than the last scan: Dealzone, Rogerkart, Dealdost, IndiaFreeStuff Tips, Hidden Loot, OMG LOOTDEALS, INDIAN CHEAP DEALS, NonStopDeals, Loot Deals 24x7.
- Not checked: Deal Dibba, which is not in the sidebar.

## CEO audit

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- Deals: 19,018 live, 538 expired, 0 pending, 0 live without a price or image.
- Posts: 2 so far on 27 December (minimum met; next blog tick 12:39 IST), 578 in total. None is missing a cover or SEO fields.
- Broadcast cursor 19696, newest deal id 19706.
- Session crons 11 of 11. Unpushed commits before this report: 0.

## Open

- #9789 (Head & Shoulders 1 L) was in stock at ₹381 at 10:03 IST. At about 11:08 IST Amazon showed no featured offer for our delivery location; the other sellers start at ₹535 plus ₹150 delivery, or ₹734 delivered free. The page still says ₹381, with a note that the price can vary by location. Next tick re-reads it and reprices or expires it if ₹381 has not returned.
- #2901, #2564 and #14357 (Amazon, no price at about 08:55 IST) and #4171 (Flipkart) were not re-read in this tick. All four are top-100 indexed deals and stay LIVE for now.
