# TG monitor 2026-12-06e (~18:40 IST)

The sidebar showed new posts in SB Loots up to 05:51 PM; the scroll loop picked them up. Elsewhere there were only category posts (CoolzTricks Boroplus, the SB Loots T2F hub). Every other group had already been read.

## New LIVE: 2 (#18445, #18446)

| # | Item | Price | MRP | Off |
|---|---|---|---|---|
| 18445 | AGARO Grand bed vacuum cleaner with UV (mite remover) | ₹4,999 | ₹7,499 | 33% |
| 18446 | Halonix 8.5W rechargeable inverter LED bulb, pack of 10 (about ₹156 each) | ₹1,560 | ₹4,490 | 65% |

Both were checked in the logged-in Amazon tab. The full `#productTitle` confirms the "(Pack of 10)" claim from the post. The bulk push answered 201 with count 2, and both rows are LIVE.

## Reposts: re-verified, with PriceHistory rows

| # | Item | Change |
|---|---|---|
| 18116 | Halonix 14W inverter bulb, pack of 10 | ₹1,763 → ₹2,399 (66% off ₹6,990) |
| 17074 | Nova NHS-840 straightener | ₹489 → ₹459 (54% off ₹995) |
| 18187 | Aqueria anti-dandruff shampoo 875ml | ₹164 → ₹161 (89% off ₹1,499) |
| 1423 | Dabur Red Gel toothpaste 300g | ₹99 → ₹98, within ±₹1; PriceHistory row only |

## Fixed: stale "checked on" dates

Reprices on old rows had left copy such as "checked on Amazon.in on 1 December 2026". I scanned all 182 deals with a PriceHistory row today and updated the 7 that still showed an older date, so the visible copy now matches the date of the price check: 18116, 18187, 17841, 17985, 13763, 3912, 4174.

## Freshness

- IndexNow: **HTTP 200 for 14 URLs** (11 slugs plus the sitemap and hub pages).
- Seen list: 5 ids added, 6,477 total.

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints plus the new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,814 / 0 / 482 |
| LIVE null price / null image | 0 / 0 |
| Broadcast cursor vs DB max | 18444 vs 18446. Today's backlog has drained |
| Unpushed commits | 0 before this report |

## Follow-up: reprice rewriter bug fixed and 10 rows repaired

While adding the date refresh to `_rp1206v3.cjs`, its self-check showed that the ₹ regex `[\d,]+` swallowed a trailing comma. "M.R.P. of ₹599, 71% off" came out as "₹599 71% off".

- Both rewriters (`_rp1206v2.cjs` and `_rp1206v3.cjs`) now use `\d[\d,]*\d`. The self-check asserts pass: comma kept after the MRP and after the price, date refreshed, per-unit rate scaled.
- `_comma1206.cjs` scanned the 49 rows the rewriters touched today and put the comma back in 10: 5177, 2101, 14532, 18351, 14284, 988, 14565, 2108, 14357, 6414. A re-run finds 0.
- IndexNow: HTTP 200 for 13 URLs.
