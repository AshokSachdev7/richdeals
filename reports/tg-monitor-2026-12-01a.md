# TG-MONITOR tick: 2026-12-01a (about 00:47 IST)

**Result:** **1 new deal LIVE**: #18067, SUNBEAN Nicamalai coffee capsules, ₹425. The push returned HTTP 201 with count 1, `created:true`. **0 reprices:** the Havells repost matches its live price. IndexNow returned **HTTP 200 for 4 urls** (1 slug plus 3 hubs). Prod slug returns 200.

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile. Playwright was healthy, so the fallback was not needed.

| Group | Newest post | Verdict |
|---|---|---|
| ONLINE SHOPPING DEALS (12:45 AM) | SUNBEAN coffee capsules ₹425, `link.amazon/B0dRm5NAF` → B0CB6SGRZ6 | **New** #18067 |
| SB Loots And Deals (12:31 AM) | `amazn.lt/TGn7oBL9` → B0CB6SGRZ6 | Same ASIN as above (cross-post) |
| Dealzone (12:39 AM) | Havells 1000W hair dryer ₹599, `link.amazon/B0ffa8ZIb` → B0H5L55GJY | Already LIVE #12642 at ₹599. PDP re-read: ₹599, in stock. Unchanged |
| CoolzTricks (12:40 AM) | "Milton products starts at 30" (`amzn.to/4twQzuv`) | Skip: multi-product loot |
| Rogerkart (12:14 AM) | "Loot fast" `rogerkart.com/r/R9vSEvn` | Skip: did not resolve off rogerkart, no product named |
| Dealdost (11:19 PM) | Boldfit jacket `fkrt.cc/zDmvokM` | Already seen (#18061, last tick) |
| INDIAN CHEAP DEALS (08:51 AM) | RR geyser `link.amazon/B0gERU1zc` | Already seen |
| Hidden Loot | Swiggy coupon | Skip: not a product |
| IndiaFreeStuff Tips (Thu), OMG LOOTDEALS (Wed), NonStopDeals (Oct 5) | Instamart loot, credit card, Flipkart category | Stale or skip |
| Loot Deals 24x7, Deal Dibba | Not in the visible sidebar | Inactive |

## Verification (logged-in Amazon tab, same-origin fetch)

| ASIN | `#corePriceDisplay .a-price-whole` | M.R.P. | Stock | Image |
|---|---|---|---|---|
| B0CB6SGRZ6 | ₹425 (matches the post) | ₹850 (50% off) | In stock, add-to-cart present | `m.media-amazon.com/images/I/71zTgHJtbbL` (HEAD 200) |
| B0H5L55GJY | ₹599 (= live #12642) | ₹1,295 | In stock, add-to-cart present | Not changed |

- Dedup: no prod DB match for B0CB6SGRZ6 by `productId`, slug substring or affiliateUrl substring. B0H5L55GJY matched #12642.
- Affiliate link: `/dp/B0CB6SGRZ6?tag=ashoksachdev-21`. Source tags `vivek123034-21` and `bhavesh015-21` stripped.
- Copy is original. The ₹ guard passed. One unverified claim (where the beans are grown) was removed before the push.
- `data/tg-multi-seen.json` now has 6,281 entries (12 added: the shortlinks, their codes and both ASINs).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 4 urls` |
| Prod `/sunbean-nicamalai-gourmet-coffee-capsules-nespresso-compatible-b0cb6sgrz6` | 200 |
| Sitemap | ISR (30 min). New rows are outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the deal immediately |

## CEO audit (about 00:47 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.19s, `/offers` 0.08s, `/blog` 0.54s, `/sitemap.xml` 0.09s, `/feed.xml` 0.08s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW | 17,444 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18067 (this tick) | OK |
| Broadcast cursor | 18066 against a DB max of 18067. The gap is the row just pushed; the external cron picks it up next run | OK |
| Posts | 518, 0 coverless, 0 SEO-less. 12-01 IST = 1; CONTENT-SEO adds the second at about 06:39 IST | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active (Loot Deals 24x7 and Deal Dibba are not even in the visible sidebar).
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- The IFS redirector is dead. The thumb-id fallback covers part of it.
