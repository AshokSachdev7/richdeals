# TELEGRAM-DEAL-MONITOR tick: 2026-11-30j (about 09:50 IST)

**Result:** **1 new deal LIVE** (#17966 Libas night suit, HTTP 201, count 1, `created:true`). Two other new source posts were duplicates whose DB price still matches the PDP, so there was no reprice. IndexNow returned **HTTP 200** for 4 urls.

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. One `browser_evaluate` over `.chat-list .ListItem.Chat` read the newest post from every group. Playwright was healthy, so the `t.me/s` fallback was not needed.

| Group | Newest post | Status |
|---|---|---|
| SB Loots And Deals | 09:41, "Cookwell Nutri Blender, 3 Jar 2 Blade @1,499" `amazn.lt/9aoZFxvl` | **Duplicate, price verified** (#4050) |
| ONLINE SHOPPING DEALS | 09:41, "Libas Printed Cotton Night Suit, ₹739" `link.amazon/B0e9OEaWB` | **New, #17966** |
| CoolzTricks Official | 09:02, "Sony ULT Field 1 loot 6900, apply ₹1000 coupon" `amzn.to/49oaH8F` | **Duplicate, price verified** (#17944) |
| Dealzone | 12:53 AM, Sony speaker | Already handled (#17944) |
| Hidden Loot | 10:23 (29th), Swiggy Black Friday coupon | Not a product |
| INDIAN CHEAP DEALS | 08:51 AM (29th), RR geyser | Already handled (#17904) |
| Rogerkart Deals | 12:21 AM, "Upto 70% off Lakme" | Skip: category post |
| Dealdost | 11:32 PM, Anjeer 1 kg | Already handled (grocery, 11-30a) |
| IndiaFreeStuff Tips, OMG LOOTDEALS, NonStopDeals | Various | Old or not a product |
| RichDeals | 09:04, #17965 Frenchware | Our own channel |

## Shortlinks and PDP verification (logged-in tab, `#corePriceDisplay_desktop_feature_div .a-price-whole`, `#availability`, add-to-cart)

| Shortlink | ASIN | Post | PDP | Stock | DB | Verdict |
|---|---|---|---|---|---|---|
| `amazn.lt/9aoZFxvl` | B0H2PT11LY | ₹1,499 | ₹1,499 (M.R.P. ₹5,000) | In stock, add-to-cart present | LIVE #4050 at ₹1,499 / ₹5,000 | Matches. No change |
| `link.amazon/B0e9OEaWB` | B0FLWR26W7 | ₹739 | ₹739 (M.R.P. ₹3,549), coupon badge present | In stock, add-to-cart present | 0 hits | **New, #17966**, 79% off |
| `amzn.to/49oaH8F` | B0CXL4FQBK | ₹6,900 after ₹1,000 coupon | ₹7,900 (M.R.P. ₹16,990), coupon badge present | In stock, add-to-cart present | LIVE #17944 at ₹7,900 | DB is correct. The ₹6,900 is the post-coupon price. No change |

The shortlink codes are not the ASINs; every ASIN came from the resolved `/dp/` URL. Dedup ran against the prod DB by `productId`, slug substring and affiliateUrl substring.

## #17966 Libas

- Image: `colorImages` hiRes keyed by `landingAsinColor` "Rust" (`81B6yF9h-LL._SL1500_`), the same as the first `initial` image. HEAD returned 200 before the push.
- Affiliate: `https://www.amazon.in/dp/B0FLWR26W7?tag=ashoksachdev-21`.
- Copy is original and every ₹ figure in the title and description was checked against price ₹739 and M.R.P. ₹3,549.
- Prod page `/libas-printed-cotton-night-suit-rust-b0flwr26w7` returns 200.

## Seen list

`data/tg-multi-seen.json` gained the 3 shortlinks and the ASINs not already present (6,108 entries).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs libas-printed-cotton-night-suit-rust-b0flwr26w7` returned **HTTP 200, 4 urls** (1 slug plus 3 hubs) |
| Sitemap | ISR (30 min). The new row is outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, so it carries the deal immediately |

## CEO audit (about 09:50 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.20s, `/offers` 0.10s, `/blog` 0.66s, `/sitemap.xml` 0.06s, `/feed.xml` 0.09s, `/api/deals` 0.13s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,343 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17966 (0 min old, this tick) | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers about 40% of Amazon cards. DesiDime homepage gave 0 cards in 11-30e (watch the 10:26 tick) | Carried |
