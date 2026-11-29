# TELEGRAM-DEAL-MONITOR tick: 2026-11-29p (about 15:50 IST)

**Result:** **5 new deals pushed LIVE** (#17900 to #17904). Every PDP matched the channel price within ₹1 and was in stock. IndexNow returned **HTTP 200 for 8 URLs**.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (healthy, no fallback needed). New posts came from Dealzone, CoolzTricks, Dealdost and ONLINE SHOPPING DEALS. ONLINE SHOPPING DEALS was opened with a trusted click to read past the truncated preview.
- **Shortlinks:** 6 were resolved with `curl -sL %{url_effective}`.
- **DB dedup:** all 5 ASINs were checked by `productId`, slug suffix and `affiliateUrl`. None existed.

## Checked

PDPs were read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`. No captcha.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| Dealzone `link.amazon/B0dbJR6WA` and CoolzTricks `amzn.to/4fyx1jo` (₹99) | B0DG5Y5KZ1 Redmi watch strap, candy pink | ₹99 / ₹999, in stock | **Pushed** |
| Dealdost `amzn.to/4B0hNvZ` (₹1,449) | B0HN5HNJHG Boldfit car back-seat inflatable bed | ₹1,449 / ₹2,999, in stock | **Pushed** |
| ONLINE SHOPPING DEALS `link.amazon/B0eM9bt4B` (₹392.18) | B0FBS4X5QC CULT half-finger gym gloves | ₹392 / ₹1,500, in stock | **Pushed** |
| ONLINE SHOPPING DEALS `link.amazon/B0b2eOp2Q` (₹299) | B0GTHNWGND GLJ VibeX women's sneakers | ₹299 / ₹2,499, in stock | **Pushed** |
| ONLINE SHOPPING DEALS `link.amazon/B04RApPyy` (₹208.92) | B0GTGSQHZ2 Tokyo Talkies oversized crop shirt | ₹208 / ₹1,499, in stock | **Pushed** |
| ONLINE SHOPPING DEALS (Prestige milk pan, RENEE), INDIAN CHEAP DEALS (RR geyser) | Older codes | Not read | Already in the seen list |
| Rogerkart `M9zEGsQ` | B0GQV895L5 Parachute shampoo | Not read | #2985, matched the PDP at 11-29n. Duplicate |
| SB Loots (Ajio Reebok/Puma round-up), NonStopDeals (Caprese category) | | Not read | Skipped, multi-product or category |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS | Swiggy coupon, Instamart, credit card | Not read | Skipped, not a store product |

## Pushed

`POST /admin/deals/bulk` returned 201 with `count: 5`, all `created: true`. Each deal has original copy dated "checked on Amazon.in on 29 November 2026", `?tag=ashoksachdev-21`, an `m.media-amazon.com` image (all HEAD 200), and passed the ₹ guard.

| id | Slug | Price / MRP |
|---|---|---|
| 17900 | `/redmi-watch-strap-candy-pink-b0dg5y5kz1` | ₹99 / ₹999 (90%) |
| 17901 | `/boldfit-car-inflatable-back-seat-bed-pump-2-pillows-black-b0hn5hnjhg` | ₹1,449 / ₹2,999 (52%) |
| 17902 | `/cult-half-finger-workout-gym-gloves-men-women-b0fbs4x5qc` | ₹392 / ₹1,500 (74%) |
| 17903 | `/glj-vibex-womens-casual-sneakers-b0gthnwgnd` | ₹299 / ₹2,499 (88%) |
| 17904 | `/tokyo-talkies-womens-oversized-crop-top-shirt-b0gtgsqhz2` | ₹208 / ₹1,499 (86%) |

- **Prod:** `/tokyo-talkies-womens-oversized-crop-top-shirt-b0gtgsqhz2` returns 200.

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the 5 new slugs. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 8 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** 6,031 → 6,043 (7 shortlink codes and 5 ASINs).

## CEO audit (about 15:52 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.27s, `/offers` 0.09s, `/blog` 0.62s, `/sitemap.xml` 0.06s, `/feed.xml` 0.08s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price or image | 17,285 / 469 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17904 / 17899 | OK. The 5 rows are from this tick, and the external broadcast cron picks them up on its next run |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met. Next CONTENT-SEO run at about 18:39 |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead (0/2 at 11-29h) | Carried |
