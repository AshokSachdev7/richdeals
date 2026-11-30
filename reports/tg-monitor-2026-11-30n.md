# TELEGRAM-DEAL-MONITOR tick: 2026-11-30n (about 13:44 IST)

**Result:** **2 new deals LIVE** (#17989 BABY GO romper ₹189, #17990 adidas Rayrun M ₹1,727). The push returned HTTP 201 with count 2, and both rows came back `created:true`. USTRAA is a duplicate of #17942 (PDP still ₹345, matching the DB). The AJIO loot is a category page and was skipped. IndexNow returned **HTTP 200 for 5 urls** (2 slugs plus 3 hubs).

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. Playwright was healthy, so the `t.me/s` fallback was not needed.
- One `browser_evaluate` over `.chat-list .ListItem.Chat` read the newest post from every group, then the open chat's recent messages were read in place.

| Post since the 12:44 tick | Link | Status |
|---|---|---|
| BABY GO cotton footed romper, pack of 2, ₹189 | `link.amazon` shortlink → B0FF1ZWJBB | **New** #17989 |
| adidas Rayrun M men's running shoe, ₹1,727 | `link.amazon` shortlink → B0C4PS7LJN | **New** #17990 |
| USTRAA, ₹345 | `link.amazon` shortlink → B0BNN1HC8D | Duplicate of #17942 |
| CoolzTricks Official 13:38, AJIO loot | `ajiio.co` → `/s/under-rs-199` | Skip: category page |
| All other groups | n/a | Unchanged, already handled |

## Shortlinks and PDP verification

Every ASIN came from the resolved `/dp/` URL, not from the shortlink code. PDPs were read through a same-origin fetch in logged-in tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- M.R.P.: the `#centerCol` M.R.P. line
- stock: `#availability` plus add-to-cart
- image: hiRes keyed by `landingAsinColor`, HEAD 200

| ASIN | Product | Post | PDP | M.R.P. | Off | Stock | Verdict |
|---|---|---|---|---|---|---|---|
| B0FF1ZWJBB | BABY GO Cotton Footed Baby Romper, pack of 2, White | ₹189 | ₹189 | ₹999 | 81% | In stock | **New** #17989 |
| B0C4PS7LJN | adidas Men Rayrun M Running Shoe, NGTSKY/WONSTE/OLDGOL | ₹1,727 | ₹1,727 | ₹4,799 | 64% | Only 3 left | **New** #17990. The description notes the low stock |
| B0BNN1HC8D | USTRAA | ₹345 | ₹345 | ₹1,197 | n/a | In stock | Duplicate of #17942 (LIVE, ₹345). No price change |

## Dedup and copy check

- Both new ASINs were checked against the prod DB by `productId`, slug substring and affiliateUrl substring before the push. Neither matched.
- The push script's ₹ guard passed: every ₹ figure in the title, description and howTo equals the price or the M.R.P. No spec claims were added beyond the PDP title and colour.

## Seen list

`data/tg-multi-seen.json` gained 5 shortlinks and 3 ASINs (6,134 entries).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 5 urls` |
| Prod page | `/adidas-rayrun-m-mens-running-shoe-night-sky-b0c4ps7ljn` returned 200 |
| Sitemap | ISR (30 min). New rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the deals immediately |

## CEO audit (about 13:47 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.22s, `/offers` 0.09s, `/blog` 0.60s, `/sitemap.xml` 0.11s, `/feed.xml` 0.11s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,367 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17990 (0 min old, this tick) | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers few cards | Carried |
