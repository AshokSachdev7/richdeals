# TG-MONITOR tick: 2026-12-01i (about 08:45 IST)

**Result:** **1 new deal LIVE** (#18074). The bulk push returned `201 count 1` with the row created. IndexNow returned **HTTP 200 for 4 urls** (1 slug plus 3 hubs). The new page returns 200 on prod.

## Pushed (1)

| # | Deal | Source | Price | Verify |
|---|---|---|---|---|
| 18074 | Himalaya Combo of Erina-EP Shampoo 500 ml + Scavon Spray 100 ml (`B07S8NMKMN`) | ONLINE SHOPPING DEALS (08:08 AM), `link.amazon/…` shortlink | ₹283 | Playwright PDP: `#corePriceDisplay .a-price-whole` = 283, add to cart present, no coupon |

- The shortlink was resolved before reading the ASIN. The source tag `vivek123034-21` was stripped and ours applied.
- This is a different product from #18070, which is the 200 ml Erina-EP shampoo alone (`B073RVF88P`).
- **No MRP was stored.** The only "M.R.P." on the page (₹150) belongs to a recommendation widget for a different product, so the deal was pushed without an MRP or discount.
- **Dedup:** the ASIN was not in `tg-multi-seen.json`, and there was no DB row matching it by `productId`, by `affiliateUrl`, or by `slug`. The image is from `m.media-amazon.com` and returned HEAD 200.

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile. Playwright was healthy, so the fallback was not needed.

| Group | Newest post | Verdict |
|---|---|---|
| ONLINE SHOPPING DEALS (08:08 AM) | Himalaya Erina-EP 500 ml + Scavon combo ₹283 | **Pushed #18074** |
| SB Loots And Deals (02:30 AM) | Settings promo | Skip, not a deal |
| Dealzone (01:46 AM) | Philips mixer grinder 750W | Already LIVE #13507 |
| CoolzTricks (12:51 AM) | TWC 5316 | Already seen |
| Rogerkart, Dealdost | `rogerkart.com/r/` loot, Boldfit jacket | Already seen |
| INDIAN CHEAP DEALS | RR geyser 25 L | Already seen |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS | Swiggy coupon, Instamart, credit card | Skip, not single-product |
| NonStopDeals | Stale (Oct 5) | Skip |

`data/tg-multi-seen.json` went from 6,297 to 6,298 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs himalaya-erina-ep-shampoo-500-ml-scavon-spray-100-ml-combo-b07s8nmkmn`: HTTP 200, 4 urls |
| Sitemap | ISR, at most 30 min stale. The new deal is outside the top-100 index set, so it is noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,451 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18074 (this tick); cursor 18073. The external broadcast cron will pick up #18074 on its next run | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback covers part of it.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
