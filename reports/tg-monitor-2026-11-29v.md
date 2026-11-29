# TELEGRAM-DEAL-MONITOR tick: 2026-11-29v (about 21:15 IST)

**Result:** **1 new deal pushed LIVE** (#17929, SB Loots men's ankle socks, 5 pairs, ₹132 / ₹599). IndexNow returned **HTTP 200 for 4 URLs**.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar. It was healthy, so no fallback was needed.
- **Shortlinks:** `amazn.lt/C37XIcID` resolved to `/dp/B0GQHK7DFV`. `link.amazon/B01EgRqNL` resolved to an `/s?k=` search page.
- **Dedup:** B0GQHK7DFV was not in the seen list or the DB (checked by `productId`, slug suffix and `affiliateUrl`).

## Checked

The PDP was read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`. No captcha.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| SB Loots (men's ankle socks, 5 pairs, @132) | B0GQHK7DFV | ₹132 / ₹599, in stock | **Pushed** (#17929) |
| Dealzone ("Loot 150") | `/s?k=dorall+collection` | Not read | Skipped, search page (already seen) |
| Rogerkart (Nature Aahar dry fruit) | fkrt.co | Not read | Skipped, grocery |
| Dealdost (perfume 200ml) | fkrt.cc | Not read | Skipped, Flipkart shortlink of a "loot" post |
| ONLINE SHOPPING DEALS (Treo lunch box) | | Not read | Already handled (#17924) |
| INDIAN CHEAP DEALS (RR geyser) | | Not read | Already handled (#17904) |
| CoolzTricks (Myntra jackets "from ₹370"), NonStopDeals (Caprese "Upto 90%") | | Not read | Skipped, category posts |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS | Swiggy, Instamart, credit card | Not read | Skipped, not a store product |

## Pushed

`POST /admin/deals/bulk` returned 201 with `count: 1`, `created: true`. Original copy dated "checked on Amazon.in on 29 November 2026", `?tag=ashoksachdev-21`, `m.media-amazon.com` image (HEAD 200). The ₹ guard caught a per-pair figure (₹26) in the first draft of the copy; it was removed before the push.

| id | Slug | Price / MRP |
|---|---|---|
| 17929 | `/mens-ankle-length-socks-cotton-blend-pack-of-5-b0gqhk7dfv` | ₹132 / ₹599 (78%) |

- **Prod:** the slug returns 200.
- **Seen list:** `data/tg-multi-seen.json` now holds 6,070 entries (`C37XIcID` and `B0GQHK7DFV` added).

## Freshness

- **IndexNow:** `indexnow-ping.mjs` with the 1 slug. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 4 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 21:15 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.19s, `/offers` 0.08s, `/blog` 0.58s, `/sitemap.xml` 0.06s, `/feed.xml` 0.09s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,310 / 0 / 0 / 0 | OK, up 1 |
| Newest deal / broadcast cursor | #17929 / 17928 | The cursor is 1 behind because this deal was just pushed. The external broadcast cron catches up on its next run |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 / SEO-less 0 | OK, rule met |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector has recovered but flaps (6/104) | Carried |
