# TG-MONITOR tick: 2026-12-01o (about 14:50 IST)

**Result:** **2 new deals LIVE** (#18129, #18130) and **1 reprice** (#1974). The bulk push returned `201 count 2`, both created. IndexNow returned **HTTP 200 for 6 urls** (3 slugs plus 3 hubs). All 3 pages return 200 on prod.

## Pushed (2)

| # | Deal | Source | Price | Verify |
|---|---|---|---|---|
| 18129 | Amazon Brand Symbol blazer jacket for men (`B0CBKLS9F5`) | CoolzTricks (02:31 PM, "1,199") | ₹1,199, MRP ₹3,999 (70% off) | Playwright PDP: `.a-price-whole` in `#corePriceDisplay` 1,199, `.basisPrice` ₹3,999, in stock, add to cart present |
| 18130 | JLab JBuds Pods ANC earbuds, black (`B0DWCRT573`) | ONLINE SHOPPING DEALS (02:23 PM, "₹2199") | ₹2,199, MRP ₹6,999 (69% off) | Same checks |

- **Shortlinks:** `amzn.to/4tx33Ci` → B0CBKLS9F5, `link.amazon/B0j00PnEA` → B0DWCRT573 (resolved before dedup).
- **Affiliate:** source tags `al12m17-21` (Symbol) and `vivek123034-21` (JLab) replaced; `/dp/ASIN?tag=ashoksachdev-21`.
- **Images:** `#landingImage` ids `61PbjfFsY-L` and `714pFGLDnsL`, clean URLs, dry run HEAD 200.
- **Dedup:** neither was in `tg-multi-seen.json`, and no DB row matched by `productId`, by `affiliateUrl` or by `slug`.
- **₹ guard:** every ₹ in title/description/steps equals price or MRP (script-enforced before POST).

## Repriced (1)

| # | Deal | Was | Now | Verify |
|---|---|---|---|---|
| 1974 | Boroplus body lotion, 400 ml (`B07VV5R3FB`) | ₹190 | ₹189, MRP ₹413 (54% off, unchanged) | SB Loots (02:34 PM, "@189", `amazn.lt/VOrUzw9H`) reposted it. PDP 189, in stock, add to cart present |

- ₹190 rewritten to ₹189 in title, description and steps; check date updated to 1 December 2026. Slug unchanged.
- A `PriceHistory` row was written, so `priceValidUntil` stays fresh.

## Skipped

| Candidate | Reason |
|---|---|
| Parxen power banks | Flipkart "starts at 899" range, not a single product |
| Lavie backpacks | "Up to 88%" range |
| RR geyser (`B0D8LH326T`) | #11191 already LIVE |
| Hidden Loot Instamart atta | Grocery |
| IndiaFreeStuff Tips | Zepto |
| Dealdost | Boldfit Flipkart loot |
| Rogerkart | Loot link, not a single product |
| OMG LOOTDEALS | Credit card |
| CoolzTricks posts before 13:45 | Handled in tick 12-01n |

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile, then the last 25 CoolzTricks messages. Playwright was healthy, so the `t.me/s/` fallback was not needed.

`data/tg-multi-seen.json` went from 6,318 to 6,320 entries.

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
| LIVE / PENDING_REVIEW | 17,507 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18130 (this tick); cursor 18128. The external broadcast cron will pick up #18129–#18130 on its next run | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- DesiDime `/new` is behind a Cloudflare challenge (12-01h). The homepage still loads.
- The IFS redirector is dead. The thumb-id fallback recovered 15 of 46 ids in ingest 12-01g.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
