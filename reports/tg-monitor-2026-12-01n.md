# TG-MONITOR tick: 2026-12-01n (about 13:45 IST)

**Result:** **2 new deals LIVE** (#18127, #18128) and **1 reprice** (#8966). The bulk push returned `201 count 2`, both created. IndexNow returned **HTTP 200 for 6 urls** (3 slugs plus 3 hubs). All 3 pages return 200 on prod.

## Pushed (2)

| # | Deal | Source | Price | Verify |
|---|---|---|---|---|
| 18127 | Biotique Eggplex & Keratin protein shampoo, 25 ml (`B0C5DK49NR`) | CoolzTricks (12:58 PM, "40") | ₹40, MRP ₹92 (57% off) | Playwright PDP: `.a-price-whole` in `#corePriceDisplay` 40, `.basisPrice` ₹92, in stock, add to cart present |
| 18128 | CrossBeats Everest 2.0 (2026) 1.43" AMOLED calling smartwatch, Camo Green (`B0GSVD3KH9`) | SB Loots (01:36 PM) | ₹3,495, MRP ₹9,999 (65% off) | Same checks |

- **Affiliate:** source tags `al12m17-21` (Biotique) and `bhavesh015-21` (CrossBeats) replaced; `/dp/ASIN?tag=ashoksachdev-21`.
- **Images:** `#landingImage` ids `61lE2DL1wAL` and `71CLAGRhJ-L`, clean URLs, dry run HEAD 200.
- **Dedup:** neither was in `tg-multi-seen.json`, and no DB row matched by `productId`, by `affiliateUrl` or by `slug`.
- **₹ guard:** every ₹ in title/description/steps equals price or MRP (script-enforced before POST).

## Repriced (1)

| # | Deal | Was | Now | Verify |
|---|---|---|---|---|
| 8966 | Amazon Basics 2-slice sandwich maker, 750 W (`B0GVKJTS9L`) | ₹793 | ₹791, MRP ₹3,545 (78% off, unchanged) | CoolzTricks (01:23 PM, "791") reposted it. PDP 791, in stock, add to cart present |

- The ₹793 in the description was rewritten to ₹791; the title has no ₹ amount. Slug unchanged.
- A `PriceHistory` row was written, so `priceValidUntil` stays fresh.

## Skipped

| Candidate | Reason |
|---|---|
| RENEE lip balm (`B0F2Z2CBYN`), Dealzone "187" | PDP ₹559 / MRP ₹750: price drift |
| WildHorn bag (`B0FWD1ZJKT`) | Already seen, rejected on an earlier tick (no DB row) |
| RR geyser (`B0D8LH326T`) | #11191 LIVE at the same ₹5,749 |
| Havells post | Resolves to an `/s?` search page |
| Milton tiffin (#15484), Wonderchef kettle (#5558 / #14532), UCB bottles (#17304) | Already seen and LIVE |
| Hidden Loot Instamart atta | Grocery |
| IndiaFreeStuff Tips | Zepto |
| Dealdost | Boldfit Flipkart loot |
| Rogerkart | Loot link, not a single product |
| OMG LOOTDEALS | Credit card |

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile, then deeper reads in CoolzTricks. Playwright was healthy, so the `t.me/s/` fallback was not needed.

`data/tg-multi-seen.json` went from 6,309 to 6,318 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (3 slugs): **HTTP 200, 6 urls** |
| Sitemap | ISR, at most 30 min stale. These deals are outside the top-100 index set, so they are noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,505 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18128 (this tick); cursor 18126. The external broadcast cron will pick up #18127–#18128 on its next run | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback recovered 15 of 46 ids in ingest 12-01g.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
