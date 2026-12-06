# TG monitor 2026-12-06f (~19:00 IST)

**Note:** the open chat had switched to our own RichDeals channel, probably the broadcast job or a manual open. The first scrape read our own posts, and I ignored it. I switched back to SB Loots with a trusted click (`browser_find` → `a[href="#-1001799721991"]`) and scrolled to the newest message.

New posts:

- SB Loots: 5 single links from 06:16 PM to 06:50 PM.
- CoolzTricks: a "Hicare" anti-mosquito racquet.
- Dealdost: Boltt ACE 5G flash deal.

## New LIVE: 3 (#18452 to #18454)

| Item | Price | MRP | Off |
|---|---|---|---|
| PCI Experto 1200mAh rechargeable anti-mosquito racquet (B0DNZMVCF1) | ₹449 | ₹999 | 55% |
| F Y V women's winter thermal woolen socks (B0HSPHM17C) | ₹199 | ₹499 | 60% |
| AGEasy Relief compact massage gun (B0FN87L798) | ₹909 | ₹1,499 | 39% |

- The CoolzTricks post calls the racquet "Hicare", but the link resolves to the PCI Experto. The title follows the PDP.
- All 3 were checked in the logged-in Amazon tab: price, add-to-cart and M.R.P. line.
- The bulk push answered 201 with count 3. All rows are LIVE.

## Reposts: repriced, with PriceHistory rows

| # | Item | Change |
|---|---|---|
| 10538 | Eveready 9W LED (B0743BLWWD) | ₹387 → ₹378, 73% off ₹1,400 |
| 13051 | BOLTT ACE 5G 64GB (Flipkart MOBHPP596AHABWNP) | ₹14,999 → ₹14,499, 42% off ₹24,999 |

The Dealdost post's ₹12,499 for the Boltt is a flash/bank-offer price. The in-tab ld+json and the visible price both show ₹14,499.

## Skipped

- **MEEWA Phool Makhana 1kg (Flipkart EDSHT7JY7BDVHMUE):** ₹665 against an inflated ₹3,000 MRP. It is grocery or snack food, so it was skipped, consistent with the grocery rejects elsewhere.

## Rewriter

The #13051 copy said "down 40% from the MRP", and the percent regex only knew the "N% off" wording. `_rp1206v3.cjs` now also rewrites "down/save/discount of N%". A self-check was added and passes, and the #13051 copy now reads "down 42%".

## Freshness and audit

- IndexNow: **HTTP 200 for 8 URLs**.
- Seen list: 5 ids added, 6,482 total.

| Check | Value |
|---|---|
| Prod 6 endpoints plus the new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,822 / 0 / 482 |
| LIVE null price / null image | 0 / 0 |
| Broadcast cursor vs DB max | 18451 vs 18454 |
| Unpushed commits | 0 before this report |
