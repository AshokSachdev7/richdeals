# TELEGRAM-DEAL-MONITOR tick: 2026-11-29s (about 18:45 IST)

**Result:** **2 new deals pushed LIVE** (#17918 kids sports shorts 2-pack, #17919 DL women's padded jacket). Both PDPs matched the channel price and both items were in stock. IndexNow returned **HTTP 200 for 5 URLs**.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar. It was healthy, so no fallback was needed. Fresh single-product posts came from CoolzTricks and ONLINE SHOPPING DEALS. The other groups' newest posts were category posts, already handled, or not store products.
- **Shortlinks:** resolved with `curl -sL %{url_effective}`.
- **Dedup:** neither ASIN was in `data/tg-multi-seen.json` (6,053 entries) or in the DB (checked by `productId`, slug suffix and `affiliateUrl`).

## Checked

PDPs were read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`. No captcha.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| CoolzTricks `amzn.to/3X9OVTp` ("Pack of 2 Kids Sports Shorts at 99") | B0HLXP7RM5 Kids Champ Print sports shorts, pack of 2 | ₹99 / ₹399, in stock | **Pushed** |
| ONLINE SHOPPING DEALS `link.amazon/B0jc8E4fA` (₹699) | B0DKZGQLBP DL Woman stand-collar padded jacket, pink | ₹699 / ₹3,999, "Only 3 left in stock" | **Pushed** |
| Dealzone (Symbol jackets "Starts at") | | Not read | Skipped, category post |
| SB Loots (Redtape sneakers, fktr.in "Upto 84%") | | Not read | Skipped, category post |
| Rogerkart, Dealdost (Punya "Starts @ ₹249") | | Not read | Skipped, category posts |
| INDIAN CHEAP DEALS (RR geyser) | | Not read | Already handled (#17904) |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS, NonStopDeals | Swiggy, Instamart, credit card, old post | Not read | Skipped, not a store product |

## Pushed

`POST /admin/deals/bulk` returned 201 with `count: 2`, both `created: true`. Both deals have original copy dated "checked on Amazon.in on 29 November 2026" and use `?tag=ashoksachdev-21` with `m.media-amazon.com` images (HEAD 200). Both passed the ₹ guard. The shorts PDP's landing colour reads "Skin", so the title leaves the colour out.

| id | Slug | Price / MRP |
|---|---|---|
| 17918 | `/kids-champ-print-sports-shorts-pack-of-2-b0hlxp7rm5` | ₹99 / ₹399 (75%) |
| 17919 | `/dl-woman-regular-fit-stand-collar-padded-jacket-pink-b0dkzgqlbp` | ₹699 / ₹3,999 (83%) |

- **Prod:** both slugs return 200.
- **Seen list:** `data/tg-multi-seen.json` now holds 6,057 entries (the 2 ASINs plus the 2 shortlink codes).

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the 2 slugs. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 5 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 18:45 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.08s, `/blog` 0.57s, `/sitemap.xml` 0.07s, `/feed.xml` 0.07s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,300 / 469 / 0 / 0 / 0 | OK, up 2 |
| Newest deal / broadcast cursor | #17919 / 17917 | The cursor is 2 behind because these deals were just pushed. The external broadcast cron catches up on its next run |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met (CONTENT-SEO 11-29d published 0) |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead (0/3 at 11-29i) | Carried |
