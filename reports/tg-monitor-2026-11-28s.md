# TELEGRAM-DEAL-MONITOR tick: 2026-11-28s (about 18:55 IST)

**Result:** **5 new deals went LIVE** (#17746–#17750, all Amazon). **2 stale LIVE duplicates were repriced** (#1974 Boroplus, #3605 POND'S) and **1 EXPIRED row was revived** (#13500 Lifelong sandwich maker), each with a PriceHistory row. 1 duplicate matches the DB. 4 posts were rejected (3 coupon or card prices, 1 unavailable) and 3 were skipped without a PDP read. IndexNow returned **HTTP 200** for 11 URLs (8 slugs plus 3 hub URLs).

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (tab 0). SB Loots, Dealzone and CoolzTricks posted after 17:47 IST, and their open chats were read with an evaluate over `.message-list-item`. The `t.me/s` fallback was not needed.
- **Shortlinks:** `link.amazon`, `amzn.to` and `amazn.lt` links were resolved with `curl -L` before dedup. One `rogerkart.com/r/` link did not resolve and was skipped.

| Group | Post | Result |
|---|---|---|
| SB Loots | Bajaj Almond Drops soap ×3, B0FF3GYM52 | **LIVE #17746** |
| SB Loots | Dabur Gulabari, B0D6B9HZ6N | Already LIVE as #13290; PDP ₹121 (M.R.P. ₹289) = DB |
| SB Loots / Dealzone `link.amazon/B037rdI93` | Boroplus body lotion, B07VV5R3FB | #1974 **repriced** ₹186 → ₹190 |
| SB Loots | POND'S Serum Boost sunscreen, B0BV23KFGY | #3605 **repriced** ₹218 → ₹241 |
| SB Loots / CoolzTricks 18:14 | Schneider 185 L fridge, B0HK852Z55, @12,615 | Rejected: PDP ₹13,990; the post price needs a coupon plus an ICICI card offer |
| SB Loots | Visio World 40" Full HD smart QLED Android TV, B0GXNND5DS | **LIVE #17747** at the PDP price of ₹12,999 |
| SB Loots | Lifelong LLSM120G sandwich maker, B08LVVTGZK | #13500 was EXPIRED (₹669); **revived LIVE** at ₹788 |
| SB Loots | Wildplay Midnight 40 ml perfume, B0DTJBTKDX | **LIVE #17748** |
| Dealzone "37" `link.amazon/A0fkZ02lh` | Davoré Water extrait de parfum, B0G3P97K1K | Rejected: no price and no add-to-cart on the PDP |
| Dealzone 18:28 / CoolzTricks 17:04 | IFB coupon post | Skipped: coupon post |
| CoolzTricks `amzn.to/4AZQlOR` | Mikram women's briefs @47, B0HNT2BWYG | **LIVE #17749** (size variants) |
| CoolzTricks `amzn.to/3WW1NfQ` | Add2Cart chanting tally counter "90 + coupon", B0HGR8YXGB | Rejected: PDP ₹109; the post price needs a coupon |
| CoolzTricks `amzn.to/3VhMZaS` | Nippo Thor AA alkaline ×10 @189, B0C73Q76TF | **LIVE #17750** |
| CoolzTricks 17:59 | Larah category post | Skipped: category post |
| Rogerkart `rogerkart.com/r/ZifBWeT` | — | Skipped: did not resolve |
| Other groups | Last post unchanged | — |

## Pushed (Amazon, verified in the logged-in Playwright tab)

| id | Deal | Price | MRP | Off |
|---|---|---|---|---|
| 17746 | Bajaj Almond Drops moisturising soap 125 g (pack of 3) | ₹122 | ₹270 | 55% |
| 17747 | Visio World 40-inch Full HD smart QLED Android TV | ₹12,999 | ₹24,999 | 48% |
| 17748 | Wildplay Midnight perfume 40 ml (unisex) | ₹155 | ₹399 | 61% |
| 17749 | Mikram women's briefs | ₹47 | ₹999 | 95% |
| 17750 | Nippo Thor alkaline AA batteries (pack of 10) | ₹189 | ₹250 | 24% |

- **Price check:** `#corePriceDisplay .a-price-whole`, M.R.P. from the `#centerCol` text, stock from `#availability` plus `#add-to-cart-button`.
- **Dedup:** the DB check (productId, slug suffix and affiliateUrl) found 0 hits for all 5 just before the push.
- **Push:** the bulk call returned `201 count 5`, and all 5 rows are LIVE.
- **₹ guard:** passed for every row.
- **Images:** the hiRes images, keyed by landingAsinColor, returned 200 on a HEAD check.
- **Prod spot-check:** #17746 returns 200.

## LIVE / EXPIRED duplicates

| id | Item | Old | New | MRP | Off |
|---|---|---|---|---|---|
| 1974 | Boroplus body lotion | ₹186 | ₹190 | ₹413 | 54% |
| 3605 | POND'S Serum Boost sunscreen SPF 55, 100 g | ₹218 | ₹241 | ₹574 | 58% |
| 13500 | Lifelong LLSM120G 750 W sandwich maker (EXPIRED → LIVE) | ₹669 | ₹788 | ₹1,300 | 39% |

- **How:** each update used `prisma.deal.update` and added a `PriceHistory` row. #1974's legacy "66% Off @ 128" title and description were rewritten. #13500 also had its `expiresAt` cleared.
- **Guards:** the ₹ guard and the % guard both passed.
- **Slugs:** not changed.
- **Prod:** #13500 returns 200.
- **No change:** #13290 Dabur Gulabari matches the DB.

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run for the 5 new slugs and the 3 updated slugs and returned **HTTP 200** for 11 URLs.
- **Sitemap:** the deals child is the top-100 pinned set, so new deals are `noindex` by design.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** all 12 ASINs were added (5,913 entries).

## CEO audit (about 18:55 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.17s, `/offers` 0.07s, `/blog` 0.60s, `/sitemap.xml` 0.07s, `/feed.xml` 0.09s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,144 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17750 / 17750 | OK, caught up |
| Posts on 11-28 (IST) | 2 (#643, #644) / coverless 0 / missing SEO fields 0 | OK. The 18:39 CONTENT-SEO tick held at 2 |
| Unpushed commits | 0 before this report | OK |
| Still open | SCHEMA-AUDIT reports for 11-26 and 11-27 are missing (next run 11-29 04:39). 11-26 IST had 0 posts (outage gap). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
