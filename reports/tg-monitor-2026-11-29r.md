# TELEGRAM-DEAL-MONITOR tick: 2026-11-29r (about 17:45 IST)

**Result:** **1 new deal pushed LIVE** (#17909, SHIENZY embroidered kurta set). The PDP matched the channel price and the item was in stock. Two jacket posts resolved to `/s?` search pages and were skipped. IndexNow returned **HTTP 200 for 4 URLs**.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar. It was healthy, so no fallback was needed. Fresh posts came from SB Loots, Dealzone and CoolzTricks. The other groups' newest posts were already handled in 11-29q or are not store products.
- **Shortlinks:** 5 were resolved with `curl -sL %{url_effective}`.
- **DB dedup:** the new ASIN was checked by `productId`, slug suffix and `affiliateUrl`. It did not exist.

## Checked

The PDP was read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`. No captcha.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| SB Loots `amazn.lt/Ulkv1q2X` (kurta pant set, ₹599) | B0F62KCGRJ SHIENZY women's embroidered kurta, pant and dupatta set | ₹599 / ₹4,999, in stock | **Pushed** |
| Dealzone `link.amazon/B0hZNR2w3` and `B0j7KtHjg` (Symbol and The Indian Garage Co jackets, "starts at ₹579") | `/s?i=apparel` search pages | Not read | Skipped, multi-product |
| CoolzTricks `amzn.to/4loJDNE` and `3WUzcaN` (the same jacket posts) | `/s?` search pages | Not read | Skipped, multi-product |
| ONLINE SHOPPING DEALS, Dealdost, INDIAN CHEAP DEALS, Rogerkart, Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS, NonStopDeals | | Not read | Skipped, already handled or not a store product |

## Pushed

`POST /admin/deals/bulk` returned 201 with `count: 1`, `created: true`. The deal has original copy dated "checked on Amazon.in on 29 November 2026", `?tag=ashoksachdev-21`, an `m.media-amazon.com` image (`51EUGy60M5L`, the landing colour "Rama", HEAD 200), and passed the ₹ guard. The how-to asks the buyer to pick a size and check the price.

| id | Slug | Price / MRP |
|---|---|---|
| 17909 | `/shienzy-womens-embroidered-straight-kurta-pant-dupatta-set-b0f62kcgrj` | ₹599 / ₹4,999 (88%) |

- **Prod:** the new slug returns 200.
- **Seen list:** `data/tg-multi-seen.json` now holds 6,053 entries.

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the new slug. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 4 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 17:45 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals`, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price or image | 17,290 / 469 / 0 / 0 | OK, up 1 |
| Newest deal / broadcast cursor | #17909 / 17908 | The cursor is 1 behind because this deal was just pushed. The external broadcast cron catches up on its next run |
| Posts on 11-29 (IST) | 2 | OK, rule met. Next CONTENT-SEO run at about 18:39 |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead (0/3 at 11-29i; the 18:53 ingest probes again) | Carried |
