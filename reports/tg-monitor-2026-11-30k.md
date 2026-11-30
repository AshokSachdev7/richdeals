# TELEGRAM-DEAL-MONITOR tick: 2026-11-30k (about 10:46 IST)

**Result:** **0 new deals.** There were 3 new source posts:
- 2 were duplicates. Lifebuoy #5307 had moved from ₹149 to ₹163, so it was **repriced**.
- 1 had no price and no add-to-cart (the STRIDERS scooter, also rejected in desidime 11-30f).

IndexNow returned **HTTP 200** for 4 urls (the repriced slug plus 3 hubs).

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`.
- One `browser_evaluate` over `.chat-list .ListItem.Chat` read the newest post from every group.
- Playwright was healthy, so the `t.me/s` fallback was not needed.

| Group | Newest post | Status |
|---|---|---|
| SB Loots And Deals | 10:41, "LIFEBUOY Ice Bath Soap Combo Pack of 5 @163" `amazn.lt/X6PW8hBu` | **Duplicate, repriced** (#5307, ₹149 to ₹163) |
| CoolzTricks Official | 10:20, "441" `amzn.to/4j7o9DH` | Rejected: no price, no add-to-cart |
| Dealzone | 10:10, "Himalaya Baby Pants Diaper XXL 44 at 511" `link.amazon/B05GfH4i4` | **Duplicate, price verified** (#17654) |
| ONLINE SHOPPING DEALS | 09:44, Cookwell Nutri Blender ₹1,499 | Already handled (#4050, 11-30j) |
| INDIAN CHEAP DEALS | 08:51 (29th), RR geyser | Already handled (#17904) |
| Rogerkart Deals | 12:21 AM, "Upto 70% off Lakme" | Skip: category post |
| Dealdost | 11:32 PM, Anjeer 1 kg | Already handled (grocery, 11-30a) |
| Hidden Loot | 10:23 (29th), Swiggy Black Friday coupon | Not a product |
| IndiaFreeStuff Tips, OMG LOOTDEALS | Thu / Wed | Old, or not a product |
| RichDeals | 10:39, #17973 TH tee | Our own channel |

## Shortlinks and PDP verification

PDPs were read in the logged-in tab using:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- stock: `#availability` plus add-to-cart

| Shortlink | ASIN | Post | PDP | Stock | DB | Verdict |
|---|---|---|---|---|---|---|
| `amazn.lt/X6PW8hBu` | B0GGBWP7L5 | ₹163 | ₹163 (M.R.P. ₹300) | In stock, add-to-cart present | LIVE #5307 at ₹149 / ₹300 | **Repriced** to ₹163, 46% off |
| `amzn.to/4j7o9DH` | B0GFLSRY1N | "441" | STRIDERS Paw Patrol scooter. No price, no add-to-cart | Unavailable | 0 hits | Rejected (same as desidime 11-30f) |
| `link.amazon/B05GfH4i4` | B0H6BHM738 | ₹511 | ₹511 (M.R.P. ₹1,199) | In stock, add-to-cart present | LIVE #17654 at ₹511 / ₹1,199 | Matches. No change |

- The shortlink codes are not the ASINs; every ASIN came from the resolved `/dp/` URL.
- Dedup ran against the prod DB by `productId`, slug substring and affiliateUrl substring.

## #5307 reprice (`apps/api/_tg1130k-reprice.cjs`)

- price changed from 149 to 163, and discountPct from 50 to 46.
- The title and description text changed from "₹149" to "₹163" and from "(50% off)" to "(46% off)". No other ₹ figures needed changing (MRP ₹300 is unchanged).
- `PriceHistory` rows were written for #5307 (₹163) and #17654 (₹511, matched), so both keep `priceValidUntil`.
- The prod page returns 200. Deal pages are force-dynamic, so the change is live with no revalidate.

## Seen list

`data/tg-multi-seen.json` gained the 3 shortlinks and 3 ASINs (6,113 entries).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs <#5307 slug>` returned **HTTP 200, 4 urls** |
| Sitemap | ISR (30 min). #5307 is outside the top-100 index set |
| `llms.txt` | Force-dynamic, so it carries the new price immediately |

## CEO audit (about 10:46 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.30s, `/offers` 0.08s, `/blog` 0.48s, `/sitemap.xml` 0.08s, `/feed.xml` 0.10s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,350 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17973, 15 min old (desidime 11-30f) | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers about 40% of Amazon cards | Carried |
