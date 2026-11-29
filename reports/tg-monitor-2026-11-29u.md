# TELEGRAM-DEAL-MONITOR tick: 2026-11-29u (about 20:46 IST)

**Result:** **1 new deal pushed LIVE** (#17924 Treo by Milton glass lunch box set). **1 LIVE duplicate checked again** (#14473 Oscar perfume combo, unchanged). IndexNow returned **HTTP 200 for 4 URLs**.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar. It was healthy, so no fallback was needed.
- **Shortlinks:** `link.amazon/B03vpVUIJ`, `link.amazon/B01EgRqNL`, `amzn.to/4tuuxbN`, `amazn.lt/oJCkpGrM`, `fkrt.co/t20L4B` and `fkrt.cc/zRTLZIJ` were resolved with `curl -sL %{url_effective}`.
- **Dedup:** B0F4RGQWP4 was in neither the seen list nor the DB (checked by `productId`, slug suffix and `affiliateUrl`).

## Checked

Amazon PDPs were read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`. No captcha. The Flipkart PDP was read from its ld+json in a Playwright tab.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| ONLINE SHOPPING DEALS `link.amazon/B03vpVUIJ` (Treo lunch box ₹629) | B0F4RGQWP4 Treo by Milton Lumino Fresh glass lunch box ×3 | ₹629 / ₹1,599, in stock | **Pushed** |
| Dealdost `fkrt.cc/zRTLZIJ` ("Loot 199 Perfume 200ml") | PERGQUTN7SZF4G24 Oscar Forever perfume combo, LIVE #14473 | ₹199, InStock | Matches the DB. Unchanged |
| Dealzone `link.amazon/B01EgRqNL` ("Loot 150") | `/s?k=dorall+collection` | Not read | Skipped, search page |
| CoolzTricks `amzn.to/4tuuxbN` ("150") | Same search page | Not read | Skipped, search page |
| SB Loots `amazn.lt/oJCkpGrM` (Dorall "upto 75%") | Search page | Not read | Skipped, search page |
| Rogerkart `fkrt.co/t20L4B` (Nature Aahar dry fruit @199) | Dell G15 laptop | Not read | Skipped, the link doesn't match the post |
| INDIAN CHEAP DEALS (RR geyser) | | Not read | Already handled (#17904) |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS, NonStopDeals | Swiggy, Instamart, credit card, old category post | Not read | Skipped, not a store product |

## Pushed

`POST /admin/deals/bulk` returned 201 with `count: 1`, `created: true`. The copy is original, dated "checked on Amazon.in on 29 November 2026", uses `?tag=ashoksachdev-21` with an `m.media-amazon.com` image (HEAD 200), and passed the ₹ guard.

| id | Slug | Price / MRP |
|---|---|---|
| 17924 | `/treo-milton-lumino-fresh-glass-lunch-box-set-of-3-320ml-b0f4rgqwp4` | ₹629 / ₹1,599 (61%) |

- **Prod:** the slug returns 200.
- **Seen list:** `data/tg-multi-seen.json` now holds 6,068 entries (the ASIN, the Flipkart pid and 6 shortlink codes were added).

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the 1 slug. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 4 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 20:46 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.23s, `/offers` 0.11s, `/blog` 0.49s, `/sitemap.xml` 0.05s, `/feed.xml` 0.09s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,305 / 0 / 0 / 0 | OK, up 1 |
| Newest deal / broadcast cursor | #17924 / 17923 | The cursor is 1 behind because this deal was just pushed. The external broadcast cron catches up on its next run |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 / SEO-less 0 | OK, rule met |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead (4th tick in a row; the 20:53 ingest probe is next) | Carried |
