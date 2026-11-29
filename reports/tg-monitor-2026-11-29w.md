# TELEGRAM-DEAL-MONITOR tick: 2026-11-29w (about 22:50 IST)

**Result:** **1 new deal pushed LIVE** (#17934, Bosch 302L MaxFlex Convert triple-door fridge, ₹39,990 / ₹59,390). IndexNow returned **HTTP 200 for 4 URLs**.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar. It was healthy, so no fallback was needed.
- **Shortlinks:** `amzn.to/496EOS9` resolved to `/dp/B0H9T73HJ7` (their tag `al12m17-21`, stripped). `myntr.it/cu4TSbD` resolved to a Myntra brand listing page.
- **Dedup:** B0H9T73HJ7 was not in the seen list or the DB (checked by `productId`, slug suffix and `affiliateUrl`).

## Checked

The PDP was read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`. No captcha.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| CoolzTricks (Bosch 302L fridge, "@31,066*") | B0H9T73HJ7 | ₹39,990 / ₹59,390, in stock | **Pushed** (#17934) at the PDP price. The post price is after a ₹3,000 checkout code and a ₹5,924 Axis card offer (39,990 − 3,000 − 5,924 = 31,066), so it is not the listing price |
| SB Loots (Aqua Red talc combo, "Upto 82% OFF") | Myntra brand listing (`/aqua-red-talc?f=Brand…`) | Not read | Skipped, category page |
| Dealdost (Nykaa hair bestsellers, "Upto 60% Off") | | Not read | Skipped, category post |
| Dealzone, Rogerkart, ONLINE SHOPPING DEALS, INDIAN CHEAP DEALS, Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS, NonStopDeals | | Not read | Unchanged since 11-29v, already handled |

## Pushed

`POST /admin/deals/bulk` returned 201 with `count: 1`, `created: true`. Original copy dated "checked on Amazon.in on 29 November 2026", `?tag=ashoksachdev-21`, `m.media-amazon.com` image (HEAD 200). The copy mentions bank-card and checkout-code offers without amounts, so it passed the ₹ guard.

| id | Slug | Price / MRP |
|---|---|---|
| 17934 | `/bosch-302l-3-star-maxflex-convert-frost-free-triple-door-refrigerator-cmc33s33vi-b0h9t73hj7` | ₹39,990 / ₹59,390 (33%) |

- **Prod:** the slug returns 200.
- **Seen list:** `data/tg-multi-seen.json` now holds 6,072 entries (`496EOS9`, `cu4TSbD` and `B0H9T73HJ7` added where not already present).

## Freshness

- **IndexNow:** `indexnow-ping.mjs` with the 1 slug. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 4 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 22:50 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.17s, `/offers` 0.08s, `/blog` 0.53s, `/sitemap.xml` 0.06s, `/feed.xml` 0.09s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,315 / 0 / 0 / 0 | OK, up 1 |
| Newest deal / broadcast cursor | #17934 / 17933 | The cursor is 1 behind because this deal was just pushed. The external broadcast cron catches up on its next run |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 / SEO-less 0 | OK, rule met |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector has recovered but flaps (6/104) | Carried |
