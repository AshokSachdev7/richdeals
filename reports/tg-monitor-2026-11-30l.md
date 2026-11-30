# TELEGRAM-DEAL-MONITOR tick: 2026-11-30l (about 11:44 IST)

**Result:** **1 new deal LIVE** (#17976, MILTON Prime 500 water bottle 470ml at ₹30). The push returned HTTP 201 with count 1 and `created:true`. 3 Milton/Treo posts were rejected for price drift and 2 were category/search posts. IndexNow returned **HTTP 200 for 4 urls** (the new slug plus 3 hubs).

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`.
- One `browser_evaluate` over `.chat-list .ListItem.Chat` read the newest post from every group.
- Playwright was healthy, so the `t.me/s` fallback was not needed.

| Group | Newest post | Status |
|---|---|---|
| SB Loots And Deals | 11:32, "Upto 70% Off On Arrow Men's Blazer" `amazn.lt/Lx6BHcLp` | Skip: category post |
| CoolzTricks Official | 11:31, same Arrow blazer post `amzn.to/3XyB0pZ` | Skip: resolves to `/s?k=Arrow+blazer` |
| ONLINE SHOPPING DEALS | 11:29, three Milton/Treo posts (chat opened with a trusted click) | **Rejected: price drift** (see below) |
| Dealzone | 11:28, "30" `link.amazon/B08WMaX8n` | **New, #17976** |
| Rogerkart, Dealdost, INDIAN CHEAP DEALS, Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS, NonStopDeals | Unchanged since 10:46 | Already handled |
| RichDeals | 11:04, BoroPlus | Our own channel |

## Shortlinks and PDP verification

PDPs were read in logged-in tab 1 (navigated, `#centerCol` innerText):
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- stock: `#availability` plus add-to-cart

| Shortlink | ASIN | Post | PDP | Stock | Verdict |
|---|---|---|---|---|---|
| `link.amazon/B0h16CPUs` | B0FGKV61L6 | Treo Ridge 210 mugs 6pc, ₹279 | ₹789 (M.R.P. ₹1,095), lightning deal, no coupon | Add-to-cart present | Rejected: drift |
| `link.amazon/B0hU0d5v6` | B0FFN8ZGT2 | MILTON Hugo tiffin 700ml Aqua Green, ₹349 | ₹793 (M.R.P. ₹1,035), no coupon | Add-to-cart present | Rejected: drift |
| `link.amazon/B0iQiT7Ct` | B0G6KD4TVY | Treo Glare & Snacks 4pc gift set, ₹349 | ₹999 (M.R.P. ₹1,600), no coupon | Add-to-cart present | Rejected: drift |
| `link.amazon/B08WMaX8n` | B0D73PGL4Q | "30" | ₹30 (M.R.P. ₹799, 96% off) | Add-to-cart present | **New, #17976** |

- The shortlink codes are not the ASINs; every ASIN came from the resolved `/dp/` URL.
- B0D73PGL4Q: "Clearance sale – no return", sold by Hamilton Housewares, shipped by Amazon. Free delivery only over ₹499 for non-Prime, and the copy says so. The title and capacity say 470ml (the about-this-item text says 500ml), so the copy uses 470ml.
- Image `61ijafOFtqL._SL1500_.jpg` returned HEAD 200.
- DB dedup by `productId`, slug substring and affiliateUrl substring found 0 hits.
- Copy check: every ₹ figure in the title, description and howTo is 30, 799 or 499, and both % figures are 96, which matches price 30 / MRP 799.

## Seen list

`data/tg-multi-seen.json` gained 6 shortlinks and 4 ASINs (6,122 entries).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs milton-prime-500-water-bottle-470ml-brown-b0d73pgl4q` returned **HTTP 200, 4 urls** |
| Prod page | `/milton-prime-500-water-bottle-470ml-brown-b0d73pgl4q` returned 200 |
| Sitemap | ISR (30 min). The new row falls outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, so it carries the deal immediately |

## CEO audit (about 11:50 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.21s, `/offers` 0.09s, `/blog` 0.55s, `/sitemap.xml` 0.08s, `/feed.xml` 0.08s, `/api/deals` 0.13s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,353 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17976 (1 min old, this tick) | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers few cards | Carried |
