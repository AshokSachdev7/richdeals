# TELEGRAM-DEAL-MONITOR tick: 2026-12-02j (about 09:46 IST)

**Result:** **2 new LIVE** (#18256 RR Signature Jwala quartz heater ₹1,049, #18257 Symbol Premium cotton twill shirt ₹539). Both prices were checked on the Amazon page in the logged-in Playwright tab, with add-to-cart present. Bulk push returned `201 count 2` (2 created). **IndexNow HTTP 200 for 5 urls**. One repost (RR geyser B0D8LH326T) is already LIVE as #11191 at the verified price.

## Sidebar read (Playwright, profile richDeals, one eval)

| Group | Newest post | Verdict |
|---|---|---|
| SB Loots And Deals | 09:41, RR Signature quartz heater "@ 1099" (`amazn.lt` → B0DMT6KFZQ) | **LIVE #18256**. PDP ₹1,049 / MRP ₹2,499 (58% off), In stock. The PDP is ₹50 below the channel price, so the deal went live at the PDP price |
| ONLINE SHOPPING DEALS | 09:10, Symbol Premium washed cotton twill shirt ₹539 (`link.amazon` → B0FBX4K1S5) | **LIVE #18257**. PDP ₹539 / MRP ₹2,699 (80% off), In stock. `#centerCol` read agrees. Image is the landing colour (Blue) |
| INDIAN CHEAP DEALS | 08:51, RR Signature Zello PRO 25L geyser ₹5,749 (B0D8LH326T) | Dup. Already seen, LIVE #11191. PDP ₹5,749 matches the DB, so no update |
| Dealzone | 09:35, "Upto 72% Off On Lakme" | Category post, rejected |
| CoolzTricks Official | 09:26, Nike, several links | Multi-product, rejected |
| Rogerkart Deals | 00:32 | Handled in an earlier tick |
| Dealdost | 12-01 19:00 | Flipkart category loot |
| Hidden Loot Deals & Offers | 12-01 17:31 | Paytm recharge, junk |
| IndiaFreeStuff Tips & Tricks | 12-01 11:27 | Zepto search loot, junk |
| OMG LOOTDEALS | Wed | Credit card promo, junk |
| NonStopDeals, Loot Deals 24x7, Deal Dibba | not in the loaded sidebar | Inactive (carried) |

Shortlinks were resolved before dedup. Source affiliate tags stripped: `bhavesh015-21`, `vivek123034-21`, `khushalsing07-21`. Dedup was run on `data/tg-multi-seen.json` (array, now 6,368) and on the DB (`productId`, `affiliateUrl` contains the ASIN, `slug` contains the ASIN). Both new ASINs had 0 hits.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` sent 2 slugs plus 3 hubs: **HTTP 200 for 5 urls** |
| New pages | Both slugs return 200 on prod |
| Sitemap | Deals child is top-100 only, by design; ISR 1800 s |
| `llms.txt` | `force-dynamic`, current per request |

## CEO audit (about 09:46 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.11s, `/blog` 0.57s, `/sitemap.xml` 0.06s, `/feed.xml` 0.07s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,634 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18257 / 18255. The 2 deals were pushed seconds ago; the external broadcast cron picks them up next run | OK |
| Posts | 521, 0 coverless, 0 SEO-less. 12-01 IST = 2. 12-02 IST = 2 | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- 82 top-100 pins reach 7 days of `priceValidUntil` on 12-06. Reprice them with PriceHistory rows before then.
- The IFS redirector is dead. The thumb-id fallback finds Amazon only, so Flipkart cards are lost.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- Tooling: the `reticle` MCP server failed to connect this session. It is not used by any cron.
