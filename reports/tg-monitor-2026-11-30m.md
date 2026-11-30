# TELEGRAM-DEAL-MONITOR tick: 2026-11-30m (about 12:44 IST)

**Result:** **0 new deals.** Only 3 posts landed since the 11:44 tick. Levi's 505 is a duplicate of #17979 (PDP still ₹1,085, matching the DB). OnePlus Nord 6 was rejected for drift (PDP ₹46,999 vs ₹43,999 posted). Arrow blazer is a category search. Nothing was pushed, so there was no IndexNow ping.

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. Playwright was healthy, so the `t.me/s` fallback was not needed.
- One `browser_evaluate` over `.chat-list .ListItem.Chat` read the newest post from every group. The ONLINE SHOPPING DEALS chat was already open, so its last 15 messages were read in place.

| Group | Newest post | Status |
|---|---|---|
| ONLINE SHOPPING DEALS | 12:37, Levi's 505 Mid Indigo ₹1,085 `link.amazon/B0bz65mnJ` | Duplicate of #17979 |
| CoolzTricks Official | 12:25, OnePlus Nord 6 8/256 "@43,999*" `amzn.to/3VW5Ubq` | **Rejected: drift** |
| Dealzone | 12:15, "Upto 70% Off On Arrow Men's Blazer" `link.amazon/B05n7woQ0` | Skip: resolves to `/s?k=Arrow+blazer` |
| SB Loots And Deals | 11:32, Arrow blazer | Handled in 11-30l |
| Rogerkart, Dealdost, INDIAN CHEAP DEALS, Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS, NonStopDeals | Unchanged | Already handled |
| RichDeals | 12:39, Go24 bottle | Our own channel |

## Shortlinks and PDP verification

PDPs were read through a same-origin fetch in logged-in tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- stock: `#availability` plus add-to-cart

| Shortlink | ASIN | Post | PDP | Stock | Verdict |
|---|---|---|---|---|---|
| `link.amazon/B0bz65mnJ` | B0GC77TY5W | Levi's 505, ₹1,085 | ₹1,085 | In stock, add-to-cart | Duplicate of #17979 (LIVE, ₹1,085). No price change |
| `amzn.to/3VW5Ubq` | B0GRB3FBBB | OnePlus Nord 6 8/256, ₹43,999 | ₹46,999 | In stock, add-to-cart | Rejected: drift. The post price is after a bank card offer. Desidime 11-30g rejected the same ASIN |
| `link.amazon/B05n7woQ0` | n/a | Arrow blazer | `/s?k=Arrow+blazer` | n/a | Skip: category search |

The shortlink codes are not the ASINs; every ASIN came from the resolved `/dp/` URL.

## Seen list

`data/tg-multi-seen.json` gained 3 shortlinks and 1 ASIN (6,126 entries).

## Freshness

Nothing was pushed, so there was no IndexNow ping. The sitemap and `llms.txt` are unchanged.

## CEO audit (about 12:44 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.23s, `/offers` 0.09s, `/blog` 0.59s, `/sitemap.xml` 0.06s, `/feed.xml` 0.08s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,360 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17983 (12 min old, desidime 11-30g) | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers few cards | Carried |
