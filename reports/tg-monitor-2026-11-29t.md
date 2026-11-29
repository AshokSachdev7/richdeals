# TELEGRAM-DEAL-MONITOR tick: 2026-11-29t (about 19:45 IST)

**Result:** **0 new deals.** All 3 single-product candidates were already LIVE. Each PDP was read again and matched the DB price, MRP and stock, so nothing was pushed or repriced. IndexNow was not run.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar. It was healthy, so no fallback was needed.
- **Shortlinks:** `4A7q9BQ`, `4A7q9lk` and `V1cQx2AM` were resolved with `curl -sL %{url_effective}`.
- **Dedup:** all 3 ASINs matched LIVE rows (checked by `productId`, slug suffix and `affiliateUrl`).

## Checked

PDPs were read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`. No captcha.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| Dealdost (Philips 80W soundbar) | B071XCQ2PQ, LIVE #17792 | ₹7,299 / ₹10,990, in stock | Matches the DB. Unchanged |
| Dealdost (Philips 2.1 speakers) | B07W41VQ91, LIVE #15691 | ₹3,499 / ₹4,990, in stock | Matches the DB. Unchanged |
| SB Loots (boAt Stone Spinx Pro) | B0CVQDJCYL, LIVE #4288 | ₹2,999 / ₹9,999, in stock | Matches the DB. Unchanged |
| CoolzTricks (Yoga Bar) | | Not read | Skipped, category post |
| Rogerkart (Punya "Starts @249") | | Not read | Skipped, category post |
| Dealzone (Symbol jackets "Starts at") | | Not read | Skipped, category post |
| ONLINE SHOPPING DEALS (DL jacket) | | Not read | Already handled (#17919) |
| INDIAN CHEAP DEALS (RR geyser) | | Not read | Already handled (#17904) |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS, NonStopDeals | Swiggy, Instamart, credit card, old post | Not read | Skipped, not a store product |

- **Seen list:** `data/tg-multi-seen.json` now holds 6,060 entries (the 3 shortlink codes were added).

## Freshness

- **IndexNow:** not run, because nothing was pushed or repriced.
- **Sitemap and llms.txt:** unchanged.

## CEO audit (about 19:45 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.23s, `/offers` 0.09s, `/blog` 0.57s, `/sitemap.xml` 0.08s, `/feed.xml` 0.10s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,300 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17919, 60 min old / 17919 | OK, caught up |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 / SEO-less 0 | OK, rule met |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead (0/3 at 11-29j, 4th tick in a row) | Carried |
