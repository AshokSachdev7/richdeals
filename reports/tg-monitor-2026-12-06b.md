# TG monitor 2026-12-06b (~16:00 IST)

The sidebar showed one new single-product post since tick 12-06a: SB Loots at 03:42 PM. Dealzone and CoolzTricks posted Myntra brand-sale category links, which I skipped.

After a reload, the SB Loots chat opens at the last-read spot (12:21 AM), not at the newest message, so it shows nothing in between. It has no public t.me/s preview to fall back on. Within that view I found 3 single-link posts from 09:04 to 09:32 PM that had not been resolved before, and resolved them.

## New LIVE: 2

| # | Product | Price | MRP | Off |
|---|---|---|---|---|
| 18385 | Tygot 3366 Aluminium Tripod 55-inch | ₹699 | ₹3,999 | 83% |
| 18386 | Dove Hair Fall Rescue Shampoo 650ml | ₹470 | ₹1,014 | 54% |

Both were checked in the logged-in Amazon tab: in stock, add-to-cart present, MRP from the M.R.P. line. Both images returned 200. The bulk push answered 201 with count 2.

## Reposts: repriced, with PriceHistory rows

| # | Product | Change |
|---|---|---|
| 14532 | Wonderchef Crescent kettle (B0BM9VP9J5) | ₹449 → ₹499, 69% off ₹1,600 |
| 1243 | Zebronics Phero Plus mouse (B0GZBRCGY7) | ₹249 → ₹199, 60% off ₹499 |

## Freshness

- IndexNow: **HTTP 200 for 7 URLs**.
- Seen list: 3 ids added, 6,442 total.

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints plus the new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,756 / 0 / 480 |
| LIVE null price / null image | 0 / 0 |
| Broadcast cursor vs DB max | 18384 vs 18386. The external cron will pick up the gap |
| Crons | 9/9 (listed at the 15:10 sitemon) |
| Unpushed commits | 0 before this report |

## Gap

There is a blind spot in SB Loots from about 12:21 AM to 03:42 PM today. Telegram restores the last-read scroll position, so a reload does not reach the newest messages. Fix next tick: scroll the message list to the bottom with `.MessageList` scrollTop = scrollHeight, then scrape.
