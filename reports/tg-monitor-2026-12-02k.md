# TELEGRAM-DEAL-MONITOR tick: 2026-12-02k (about 10:50 IST)

**Result:** **2 new LIVE** (#18258 Symbol men's stretch slim-fit cargo pants ₹449, #18259 Jockey 2549 women's cotton-rich thermal set ₹729). Both prices were checked on the Amazon page in the logged-in Playwright tab, with add-to-cart present. Bulk push returned `201 count 2` (2 created). **IndexNow HTTP 200 for 5 urls**. One repost (B00K0AMYFO) is already LIVE as #16920 at the verified price.

## Sidebar read (Playwright, profile richDeals, one eval)

| Group | Newest post | Verdict |
|---|---|---|
| CoolzTricks Official | 10:43, Symbol cargo pants "@449, Regular 649" (`link.amazon` → B07572NZLN) | **LIVE #18258**. PDP ₹449 / MRP ₹2,599 (83% off), In stock. The PDP MRP is used, not the channel's "Regular 649". Image is the landing colour (Mountain Grey) |
| SB Loots And Deals | 10:29, Jockey 2549 thermal set, no price in post (`amazn.lt` → B0FTYXBXMS) | **LIVE #18259**. PDP ₹729 / MRP ₹1,199 (39% off), In stock. Image is the landing colour (Charcoal Melange) |
| SB Loots And Deals | 10:38, `amazn.lt` → B00K0AMYFO | Dup. LIVE #16920. PDP ₹851 / ₹2,190 matches the DB, so no update |
| Dealzone | 10:23, "Upto 50% Off On Nike Shoes/Bags" | Category post, rejected |
| ONLINE SHOPPING DEALS | 09:10, Symbol shirt | Handled in 12-02j |
| INDIAN CHEAP DEALS | 08:51, RR geyser | Handled in 12-02j |
| Rogerkart Deals | 00:32 | Handled in an earlier tick |
| Dealdost | 12-01 19:00 | Lotus category loot |
| Hidden Loot Deals & Offers | 12-01 17:31 | Paytm recharge, junk |
| IndiaFreeStuff Tips & Tricks | 12-01 11:27 | Zepto loot, junk |
| OMG LOOTDEALS | Wed | Credit card promo, junk |
| NonStopDeals, Loot Deals 24x7, Deal Dibba | not in the loaded sidebar | Inactive (carried) |

Shortlinks were resolved before dedup. Source affiliate tags stripped: `al12m17-21`, `bhavesh015-21`. Dedup was run on `data/tg-multi-seen.json` (array, now 6,370) and on the DB (`productId`, `affiliateUrl` contains the ASIN, `slug` contains the ASIN). Both new ASINs had 0 hits. Descriptions use PDP product facts only; ₹ guard passed (every ₹ amount equals the price or MRP).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` sent 2 slugs plus 3 hubs: **HTTP 200 for 5 urls** |
| New pages | Both slugs return 200 on prod (0.15 s, 0.13 s) |
| Read back | #18258 and #18259 LIVE, price, MRP and image as pushed |
| Sitemap | Deals child is top-100 only, by design; ISR 1800 s |
| `llms.txt` | `force-dynamic`, current per request |

## CEO audit (about 10:50 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.21s, `/offers` 0.08s, `/blog` 0.61s, `/sitemap.xml` 0.06s, `/feed.xml` 0.09s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,636 / 0 / 473 | OK |
| LIVE null price / null image | 0 | OK |
| Newest deal / broadcast cursor | #18259 / 18257. The 2 deals were pushed seconds ago; the external broadcast cron picks them up next run | OK |
| Posts | 521, 0 coverless. 12-01 IST = 2. 12-02 IST = 2 | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- 82 top-100 pins reach 7 days of `priceValidUntil` on 12-06. Reprice them with PriceHistory rows before then.
- The IFS redirector is dead. The thumb-id fallback finds Amazon only, so Flipkart cards are lost.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- The DB tunnel dropped at about 10:3x IST and reconnected on its own; the desidime 12-02f tick crashed on it and is rerun next.
- Tooling: the `reticle` MCP server failed to connect this session. It is not used by any cron.
