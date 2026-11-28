# TELEGRAM-DEAL-MONITOR tick: 2026-11-28t (about 19:50 IST)

**Result:** **4 new deals went LIVE** (#17783–#17786, all Amazon). **2 stale LIVE duplicates were repriced** (#2171 Philips 30 W LED bulb, #15200 wood key holder), each with a PriceHistory row and a new image. 1 duplicate matches the DB. 4 posts were skipped without a PDP read (2 category posts, 1 coupon post, 1 unresolved shortlink). IndexNow returned **HTTP 200** for 9 URLs (6 slugs plus 3 hub URLs).

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (tab 0). Dealzone, CoolzTricks, SB Loots, Dealdost, Rogerkart and Hidden Loot had new posts since 11-28s, and their open chats were read with an evaluate over `.message-list-item`. The `t.me/s` fallback was not needed.
- **Shortlinks:** `link.amazon`, `amzn.to` and `amazn.lt` links were resolved with `curl -L` before dedup. One `rogerkart.com/r/` link still did not resolve and was skipped.

| Group | Post | Result |
|---|---|---|
| Dealzone 19:42 "300" `link.amazon/B06uLcDDT` | Aurelia women's high-rise relaxed-fit tights, B0BRN9DP2P | "300" is a counter, not a price. **LIVE #17783** at the PDP price of ₹205 |
| CoolzTricks 19:22 `amzn.to/4jgvQpR` | KT MEN Strength Boost 2-in-1 shampoo and conditioner, B0HSBHRBNC | **LIVE #17784** |
| SB Loots 18:55 `amazn.lt/3SWTpLfn` | Happilo Maha Lakshmi gift box, B0HFWSXGSM | **LIVE #17785** |
| SB Loots 19:12 `amazn.lt/AEklTtIH` | MarwarBites Afghani Anjeer 1 kg, B0G4RFMPWY | **LIVE #17786** (pack variants) |
| CoolzTricks 19:00 `amzn.to/4jd3Bsc` | Philips 30 W B22 LED bulb @174, B07P2J21V5 | The PDP is ₹410, so the post price is not available. #2171 was **repriced** from a stale ₹216 to ₹410 |
| CoolzTricks 19:06 / SB Loots 19:05 `amzn.to/4zLfNXi`, `amazn.lt/5wAxCqmU` | Wood key holder with 8 hooks @89, B0GDQD7KH4 | #15200 was **repriced** from ₹49 (null M.R.P.) to ₹89 |
| Dealzone 17:36 `link.amazon/B04K52K55` | Lakme Retinol day creme, B00FVUGVPM | Already LIVE as #4312 at ₹399, which matches the post. No change |
| Dealdost 19:08 | Yoga Bar, 3 links | Skipped: category post |
| CoolzTricks 18:58 | Philips earbuds | Skipped: category post |
| Rogerkart 18:32 `rogerkart.com/r/ZifBWeT` | — | Skipped: did not resolve (same as 11-28s) |
| Hidden Loot | Swiggy coupon | Skipped: coupon post |
| Other groups | Last post unchanged | — |

## Pushed (Amazon, verified in the logged-in Playwright tab)

| id | Deal | Price | MRP | Off |
|---|---|---|---|---|
| 17783 | Aurelia women's high-rise relaxed-fit tights (size variants) | ₹205 | ₹599 | 66% |
| 17784 | KT MEN Strength Boost 2-in-1 shampoo and conditioner | ₹189 | ₹199 | 5% |
| 17785 | Happilo Maha Lakshmi dry fruit gift box | ₹799 | ₹1,500 | 47% |
| 17786 | MarwarBites Afghani Anjeer 1 kg | ₹420 | ₹1,099 | 62% |

- **Price check:** `#corePriceDisplay .a-price-whole`, M.R.P. from the `#centerCol` text, stock from `#availability` plus `#add-to-cart-button`. The Aurelia listing shows "only 1 left" in the default size.
- **Dedup:** the DB check (productId, slug suffix and affiliateUrl) found 0 hits for all 4 just before the push.
- **Push:** the bulk call returned `201 count 4`, and all 4 rows are LIVE.
- **₹ guard:** passed for every row.
- **Images:** all 4 returned 200 on a HEAD check. For #17786 the first `hiRes` could have been another pack variant, so the `#landingImage` image (`51oB6JhFZCL.jpg`) was used instead.
- **Prod spot-check:** #17783 returns 200.

## LIVE duplicates repriced

| id | Item | Old | New | MRP | Off |
|---|---|---|---|---|---|
| 2171 | Philips 30 W B22 LED bulb | ₹216 | ₹410 | ₹750 | 45% |
| 15200 | Wood key holder with 8 hooks | ₹49 (M.R.P. null) | ₹89 | ₹799 | 89% |

- **How:** each update used `prisma.deal.update` (price, mrp, discountPct, title, description, howTo, image) and added a `PriceHistory` row.
- **Guards:** the ₹ guard and the % guard both passed.
- **Slugs:** not changed.
- **Prod:** #2171 returns 200.
- **No change:** #4312 Lakme Retinol matches the DB.

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run for the 4 new slugs and the 2 repriced slugs and returned **HTTP 200** for 9 URLs.
- **Sitemap:** the deals child is the top-100 pinned set, so new deals are `noindex` by design.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** all 6 ASINs were added (5,919 entries).

## CEO audit (about 19:55 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.21s, `/offers` 0.09s, `/blog` 0.55s, `/sitemap.xml` 0.05s, `/feed.xml` 0.10s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,180 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17786 / 17782 | OK. The cursor caught up with the 11-28i ingest; the 4 new rows go out on the next external tg-broadcast run |
| Posts on 11-28 (IST) | 2 (#643, #644) / coverless 0 / missing SEO fields 0 | OK |
| Session crons | 9 in CronList: all 8 roster jobs plus the desidime session cron | OK |
| Unpushed commits | 0 before this report | OK |
| Still open | SCHEMA-AUDIT reports for 11-26 and 11-27 are missing (next run 11-29 04:39). 11-26 IST had 0 posts (outage gap). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
