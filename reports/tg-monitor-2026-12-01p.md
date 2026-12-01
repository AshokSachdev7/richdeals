# TG-MONITOR tick: 2026-12-01p (about 15:45 IST)

**Result:** **0 new deals** and **1 reprice** (#2882). The only fresh single-product post was a repost of a deal already LIVE, so there was no bulk push. IndexNow returned **HTTP 200 for 4 urls** (1 slug plus 3 hubs). The page returns 200 on prod.

## Repriced (1)

| # | Deal | Was | Now | Verify |
|---|---|---|---|---|
| 2882 | Havells 1200mm Ambrose BLDC ceiling fan with remote (`B0BHJCC4S5`) | ₹2,882, MRP ₹5,880 (51% off), "₹890 coupon" note | ₹2,490, MRP ₹6,190 (60% off), no coupon note | Dealzone (03:37 PM, "at 2490") reposted it. Playwright PDP: `.a-price-whole` in `#corePriceDisplay` 2,490, `.basisPrice` ₹6,190, in stock, add to cart present |

- **Shortlink:** `link.amazon/B07e3VHEK` → B0BHJCC4S5 (source tag `glitzdeal05-21`). Resolved before dedup.
- **Dedup:** the ASIN was already in `tg-multi-seen.json`, and the DB matched #2882 by `productId`. A LIVE repost means the price moved, so the PDP was re-read.
- **Coupon:** the channel price equals the PDP price, so the old "Apply ₹890 Coupon" note was stale and was removed.
- ₹2882/₹5880/51% rewritten to ₹2490/₹6190/60% in the description; check date set to 1 December 2026. The title has no ₹. Slug and affiliate URL (`?tag=ashoksachdev-21`) are unchanged.
- **₹ guard:** every ₹ equals price or MRP (script-enforced). A `PriceHistory` row was written, so `priceValidUntil` stays fresh.

## Skipped

| Candidate | Reason |
|---|---|
| CoolzTricks GAP clothing (02:59 PM) | "Flat 70-74%" range across 5 category links |
| CoolzTricks Cetaphil (03:33 PM) | "Upto 64%" range |
| SB Loots (03:24 PM) | Amazon Fresh cashback |
| RichDeals (03:19 PM) | Our own channel |
| ONLINE SHOPPING DEALS JLab | Pushed in tick 12-01o (#18130) |
| INDIAN CHEAP DEALS RR geyser | #11191 already LIVE |
| Hidden Loot / IndiaFreeStuff Tips / Rogerkart / Dealdost / OMG LOOTDEALS | Instamart atta, Zepto, loot link, Boldfit Flipkart loot, credit card |

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile, then the last 25 CoolzTricks messages. Playwright was healthy, so the `t.me/s/` fallback was not needed.

`data/tg-multi-seen.json` is unchanged at 6,320 entries (the one ASIN was already present).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (1 slug): **HTTP 200, 4 urls** |
| Sitemap | ISR, at most 30 min stale. #2882 is outside the top-100 index set, so it is noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,524 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18147 (0.72 h old); cursor 18147, caught up | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback recovered 24 of 35 ids in ingest 12-01h.
- DesiDime `/new` is behind a Cloudflare challenge (12-01h). The homepage still loads.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
