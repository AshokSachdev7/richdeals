# Telegram deal monitor, 27 December 2026 (m), about 12:05 IST

3 new deals are live and 2 existing deals were repriced. Two more got a coupon note.

## New posts checked

Posts came from CoolzTricks and SB Loots; 17 links were resolved. Prices were read on the store product pages.

| Item | Result |
|---|---|
| B0DZ235M55, Secret Temptation Dew body mist 135 ml | New: ₹119, M.R.P. ₹265 (55% off), 3% coupon noted |
| B0DJF77QKK, Secret Temptation Diva EDP 50 ml | New: ₹163, M.R.P. ₹399 (59% off) |
| Ajio 443126390_olive, DNMX wide-leg jeans | New: ₹403, M.R.P. ₹1,299 (69% off), code NEW30 noted, Cuelinks link |
| B08THLDQLW, Secret Temptation Romance 225 ml | Already live as #18450. Repriced ₹119 → ₹157, 3% coupon noted |
| B0BWS2QDHP, Secret Temptation Jazz 30 ml | Already live as #2928. Repriced ₹99 → ₹107 |
| B0HFKKRLX1, Livon shampoo 1 L | Already live as #14234 at ₹449, unchanged. The page shows a 34% coupon, which accounts for the posted ₹297; note added |
| B0HK3MWQCG, Set Wet Royal | Already live as #15431 at ₹99, unchanged. The page shows a 2% coupon, not the posted 50%; note added |
| B071ZQ2MZ1, Secret Temptation Te Amo | Already live as #52 at ₹100, unchanged |
| B0D9TR16ZJ, Cadlec Nova heater rod | Already live as #19034 at ₹399, unchanged |
| 9790799829, "Chanel Coco Mademoiselle 100 ml" at ₹799 | Rejected: implausible price for the brand, counterfeit risk |
| Flipkart AFSHR57B6WGGCUZA, MAXFOOT parchment paper | Rejected: minimum order of 2 |
| amzn.to/4kB8nS5, ajiio.co/CepML4, ajiio.co/hlRwzE | Rejected: search pages |

## Verification

- New deals: 3 of 3 pass on the live site (schema price, visible price, offer validity date, in stock).
- Existing deals: 6 of 6 pass the same check after one fix. #15431 and #14234 had no offer validity date in their schema because their last price-history entry was over 14 days old. Today's confirmed prices were recorded for them, and for #52 and #19034.
- IndexNow: HTTP 200, 10 URLs (7 deals and 3 hub paths). Bing: HTTP 200. #52 and #19034 were not pinged, since their price and text did not change.

## Coverage

- Deal Dibba was not checked, because it is not in the sidebar.
- Newest messages seen: CoolzTricks 222259, SB Loots 320731, ONLINE SHOPPING DEALS 7792, Dealzone 13814, Rogerkart 42603.
- The other groups had nothing newer than earlier scans.

## CEO audit (12:07 IST)

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- Deals: 19,020 live, 539 expired, 0 pending, 0 live without a price or image.
- Posts: 2 so far today, 3 yesterday, 578 in total. None is missing a cover or SEO fields.
- Broadcast cursor 19709 (re-read after the audit), equal to the newest deal id: the 3 new deals have been processed by the broadcast job.
- Session crons 11 of 11. Unpushed commits before this report: 0.

## Open

- #2901 (Timex, ₹2,599) and #2564 (Conscious Chemist, ₹279) were unavailable on Amazon earlier today and not re-read in this tick. Both are top-100 indexed deals. They stay live until 28 December and expire then if still unavailable.
- #4171 (Wild Stone, Flipkart, ₹336), also top-100, has not been re-read today.
