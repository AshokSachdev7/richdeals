# TG-MONITOR tick: 2026-12-01j (about 09:50 IST)

**Result:** **1 new deal LIVE** (#18078) and **1 reprice** (#2287). The bulk push returned `201 count 1` with the row created. IndexNow returned **HTTP 200 for 5 urls** (2 slugs plus 3 hubs). Both pages return 200 on prod.

## Pushed (1)

| # | Deal | Source | Price | Verify |
|---|---|---|---|---|
| 18078 | Spykar Women Sweatshirt, Baby Pink (`B0CH833VG5`) | CoolzTricks (09:40 AM), `amzn.to/…` shortlink | ₹320, MRP ₹1,599 (80% off) | Playwright PDP: `#corePriceDisplay .a-price-whole` = 320, `.basisPrice` ₹1,599, add to cart present, no coupon |

- The shortlink was resolved before reading the ASIN, and our tag was applied.
- **Image:** the colorImages regex returned nothing on this apparel PDP. The `#landingImage` `data-a-dynamic-image` gave `51hMs+TkDdL`. That is the landing image for `landingAsinColor` = Baby Pink, so it is the right variant. HEAD returned 200.
- **Dedup:** the ASIN was not in `tg-multi-seen.json`, and there was no DB row for it.

## Repriced (1)

| # | Deal | Was | Now | Verify |
|---|---|---|---|---|
| 2287 | DiSano Classic Crunchy Peanut Butter 924 g (`B0BFDJNDBT`) | ₹199, no MRP | ₹200, MRP ₹399 (50% off) | SB Loots (09:31 AM) reposted it at ₹200. Read on the PDP: 200, MRP ₹399, in stock, add to cart present |

- Wrote a `PriceHistory` row, so `priceValidUntil` stays fresh.
- The description said "under two hundred". At ₹200 that was no longer true, so it was rewritten to state ₹200 and the ₹399 MRP. The title carries no ₹.

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile. Playwright was healthy, so the fallback was not needed.

| Group | Newest post | Verdict |
|---|---|---|
| CoolzTricks (09:40 AM) | Spykar women sweatshirt ₹320 | **Pushed #18078** |
| SB Loots And Deals (09:31 AM) | DiSano peanut butter 924 g ₹200 | **Repriced #2287** |
| ONLINE SHOPPING DEALS | Himalaya combo | Already LIVE #18074 |
| Dealzone | Philips mixer grinder | Already LIVE #13507 |
| Rogerkart, Dealdost, INDIAN CHEAP DEALS | Loot, Boldfit jacket, RR geyser | Already seen |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS | Swiggy, Instamart, credit card | Skip, not single-product |
| NonStopDeals | Stale | Skip |

`data/tg-multi-seen.json` went from 6,298 to 6,299 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (2 slugs): HTTP 200, 5 urls |
| Sitemap | ISR, at most 30 min stale. #18078 is outside the top-100 index set, so it is noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,455 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18078 (this tick) | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback (now reading og:image) covers part of it.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
