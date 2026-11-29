# TELEGRAM-DEAL-MONITOR tick: 2026-11-29q (about 16:50 IST)

**Result:** **1 new deal pushed LIVE** (#17908, Portronics Toad One mouse). The PDP matched the channel price and the item was in stock. One LIVE duplicate was re-read and was unchanged. IndexNow returned **HTTP 200 for 4 URLs**.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar. It was healthy, so no fallback was needed. Fresh posts came from Dealzone, SB Loots and CoolzTricks. The other groups' newest posts were already handled in 11-29p or are not store products.
- **Shortlinks:** 4 were resolved with `curl -sL %{url_effective}`.
- **DB dedup:** the new ASIN was checked by `productId`, slug suffix and `affiliateUrl`. It did not exist.

## Checked

PDPs were read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`. No captcha.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| Dealzone `link.amazon/B0b9JxHJP` (₹499) | B0BG8LZNYL Portronics Toad One Bluetooth mouse, black | ₹499 / ₹1,499, in stock | **Pushed** |
| SB Loots `amazn.lt/khh58gvV` (₹399) | B0B7NM8MVL GM 1000W immersion rod with bucket guard | ₹399 / ₹750, in stock | #15081 is already LIVE at ₹399 / ₹750. Duplicate, unchanged |
| CoolzTricks `amzn.to/4jJBwtS` (Mosscare makeup cleanser, ₹349 after a coupon) | `/s?k=Makeup+Cleanser` search page | Not read | Skipped, not a single product |
| Dealdost `amzn.to/4B0hNvZ` (₹1,449) | B0HN5HNJHG Boldfit inflatable car bed | Not read | #17901, pushed and verified in 11-29p |
| ONLINE SHOPPING DEALS (Tokyo Talkies crop top), INDIAN CHEAP DEALS (RR geyser) | | Not read | Already handled (#17904, and in the seen list) |
| Rogerkart, Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS, NonStopDeals | Redirector, Swiggy coupon, Instamart, credit card, Flipkart category | Not read | Skipped, old or not a store product |

## Pushed

`POST /admin/deals/bulk` returned 201 with `count: 1`, `created: true`. The deal has original copy dated "checked on Amazon.in on 29 November 2026", `?tag=ashoksachdev-21`, an `m.media-amazon.com` image (`51hZtBRUFBL`, the black variant, HEAD 200), and passed the ₹ guard.

| id | Slug | Price / MRP |
|---|---|---|
| 17908 | `/portronics-toad-one-bluetooth-mouse-2-4ghz-bt-5-3-black-b0bg8lznyl` | ₹499 / ₹1,499 (67%) |

- **Prod:** the new slug returns 200.
- **Seen list:** `data/tg-multi-seen.json` now holds 6,047 entries.

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the new slug. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 4 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 16:50 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.10s, `/blog` 0.61s, `/sitemap.xml` 0.08s, `/feed.xml` 0.10s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,289 / 469 / 0 / 0 / 0 | OK, up 1 |
| Newest deal / broadcast cursor | #17908 / 17907 | The cursor is 1 behind because this deal was just pushed. The external broadcast cron catches up on its next run |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met. Next CONTENT-SEO run at about 18:39 |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active (Loot Deals 24x7 and Deal Dibba are not in the sidebar). Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead (0/2 at 11-29h; the 16:53 ingest probes again) | Carried |
