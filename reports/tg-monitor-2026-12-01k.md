# TG-MONITOR tick: 2026-12-01k (about 10:55 IST)

**Result:** **4 new deals LIVE** (#18088–#18091) and **1 reprice** (#15484). The bulk push returned `201 count 4`, with all 4 created. IndexNow returned **HTTP 200 for 8 urls** (5 slugs plus 3 hubs). All 5 pages return 200 on prod.

## Pushed (4)

| # | Deal | Source | Price | Verify |
|---|---|---|---|---|
| 18088 | Lifelong Trim EZ cordless beard trimmer (`B0FKBMB6NW`) | SB Loots (10:37 AM), `amazn.lt` shortlink | ₹439, MRP ₹1,499 (71% off) | Playwright PDP: `.a-price-whole` 439, `.basisPrice` ₹1,499, in stock, add to cart present |
| 18089 | Lakme Absolute Blur Perfect matte face primer (`B01GT8JSH2`) | CoolzTricks (10:37 AM), `link.amazon` shortlink | ₹355, MRP ₹875 (59% off) | PDP 355 / ₹875, matching the channel; in stock, add to cart present |
| 18090 | Himalaya Fur Glow pet shampoo, 200 ml (`B01IFD4VCQ`) | CoolzTricks (10:37 AM), `link.amazon` shortlink | ₹141, MRP ₹356 (60% off) | PDP 141 / ₹356; in stock, add to cart present |
| 18091 | Himalaya Erina Fresh rinse-free pet dry shampoo, 150 ml (`B0GQ9S911N`) | CoolzTricks (10:37 AM), `link.amazon` shortlink | ₹139, MRP ₹350 (60% off) | PDP 139 / ₹350; in stock, add to cart present. The page also shows an extra "Apply 5% coupon"; the channel price is the listed price, not the post-coupon price |

- **Shortlinks:** all were resolved before reading the ASIN. As noted in memory, the SB Loots host is `amazn.lt`, because `amzn.lt` just echoes back. Each `link.amazon` code differed from the real ASIN, and the source tags (`al12m17-21`, `bhavesh015-21`) were replaced with ours.
- **Copy:** the "pet" wording comes from the PDP feature bullets (coat, flea bite, "keeps pets clean"), so it is not a guess. No sizes or claims beyond what the PDP shows.
- **Images:** taken from `#landingImage` `data-a-dynamic-image` for each ASIN; all returned HEAD 200.
- **Dedup:** none of the 4 was in `tg-multi-seen.json`, and none had a DB row by `productId`, by `affiliateUrl` containing the ASIN, or by `slug` containing the lowercase ASIN.

## Repriced (1)

| # | Deal | Was | Now | Verify |
|---|---|---|---|---|
| 15484 | Milton Mini Fun Treat kids tiffin 650 ml, Light Yellow (`B09ZBDX3PG`) | ₹113 (51% off) | ₹209, MRP ₹230 (9% off) | CoolzTricks (10:05 AM) reposted it. PDP `.a-price-whole` 209, in stock, add to cart present |

- Wrote a `PriceHistory` row, so `priceValidUntil` stays fresh.
- The title and description had a stale ₹113 and "51% off"; both were rewritten to ₹209 / 9%.

## Skipped

| Candidate | Reason |
|---|---|
| Wonderchef Crescent 1.5 L kettle (`B0BM9VP9J5`), CoolzTricks 10:25 AM | Already LIVE at the same ₹449 (#5558, #14532) and already in seen |

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile. Playwright was healthy, so the fallback was not needed.

| Group | Newest post | Verdict |
|---|---|---|
| SB Loots And Deals (10:37 AM) | Lifelong beard trimmer ₹439 | **Pushed #18088** |
| CoolzTricks (10:37 / 10:25 / 10:05 AM) | Lakme primer, 2 Himalaya pet products, Wonderchef kettle, Milton tiffin | **Pushed #18089–#18091**, **repriced #15484**, kettle already LIVE |
| ONLINE SHOPPING DEALS | Himalaya combo | Already LIVE #18074 |
| Dealzone | Philips mixer grinder | Already LIVE #13507 |
| Rogerkart, Dealdost, INDIAN CHEAP DEALS | Loot, Boldfit jacket, RR geyser | Already seen |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS | Swiggy, Instamart, credit card | Skip, not single-product |
| NonStopDeals | Stale | Skip |

`data/tg-multi-seen.json` went from 6,299 to 6,304 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (5 slugs): **HTTP 200, 8 urls** |
| Sitemap | ISR, at most 30 min stale. These deals are outside the top-100 index set, so they are noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,468 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18091 (this tick); cursor 18087. The external broadcast cron will pick up #18088–#18091 on its next run | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback (now reading og:image) covers part of it.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
