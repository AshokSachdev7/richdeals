# TG monitor 2026-12-07t (~20:00 IST)

**Result: 3 new deals pushed LIVE (#18534–#18536, bulk count 3) and 1 repriced. IndexNow returned HTTP 200 for 7 urls.**

The sidebar shows new posts since 12-07s from 5 groups.

## Pushed

| Deal | Store | Price / MRP | How it was verified |
|---|---|---|---|
| Cetaphil oily skin cleanser with vitamin B5, 118 ml (16712224) | Myntra → InRDeals | ₹554 / ₹749 (26%), **₹470 with coupon DERMAGLOW15** | Rendered PDP in the tab: `.pdp-price` ₹554, coupon and "Best Price Rs. 470" both shown on the page. Saved as `couponCode` + `couponNote`. The channel's ₹493 was an older coupon price |
| Chemist at Play acne-control face wash, 300 ml (FCWHBHTC2PTZR33G) | Flipkart | ₹289 / ₹897 (68%) | In-tab ld+json 289 InStock. ₹260 needs a bank offer |
| Safari Magnum Zeno 55 cabin suitcase, 8 wheels, teal (STCHDUDP4CWHGZVK) | Flipkart | ₹1,349 / ₹7,365 (82%) | In-tab ld+json 1349 InStock. Copy warns the luggage MRP is inflated and reminds readers of the 7 kg cabin limit |

## Repriced

- **#9715 AGARO Pulse 51W dual-port car charger (B0FVLMC8PB):** reposted by SB Loots. The PDP reads ₹199 / ₹999 / −80%, In stock, add-to-cart present. The DB had ₹193 / 81%; it is now ₹199 / 80% in price, title and description, with a PriceHistory row.

## Skipped

- Dealdost "gaming keyboard from ₹449 / mouse from ₹139": category post.

All handled links are now in `tg-multi-seen.json` (6,558 entries).

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints + a new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,902 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Newest deal | #18536, 0 min |
| Posts | 531, 0 coverless, 0 without SEO fields. 12-07 IST = 3 |
| tg-broadcast cursor | 18533 against DB max 18536. The external cron catches up on its own |
| Unpushed commits | 0 before this report |
