# TELEGRAM-DEAL-MONITOR tick: 2026-11-30g (about 06:46 IST)

**Result:** **0 new deals.** The sidebar matches 11-30f (05:43 IST) row for row: no source group has posted since. Nothing was pushed, so there was no IndexNow ping.

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. One `browser_evaluate` over `.chat-list .ListItem.Chat` read the newest post from every group. Playwright was healthy, so the `t.me/s` fallback was not needed.

| Group | Newest post | Status |
|---|---|---|
| SB Loots And Deals | 02:34, "missed some loots" settings promo | Not a deal |
| Dealzone | 12:53 AM, Sony speaker `link.amazon/B0cFVZQJ3` | Already handled (#17944, 11-30b) |
| Rogerkart Deals | 12:21 AM, "Upto 70% off Lakme" | Skip: category post |
| CoolzTricks Official | 12:11 AM, "Upto 94% off Popwings / Rangriti" | Skip: category post |
| Dealdost | 11:32 PM, Anjeer 1 kg | Already handled (grocery, 11-30a) |
| INDIAN CHEAP DEALS | 08:51 AM (29th), RR geyser | Already handled (#17904) |
| ONLINE SHOPPING DEALS | Sun, Treo lunch box | Old, already handled |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS, NonStopDeals | Swiggy, Instamart, credit card, Caprese category | Old or not a product |
| RichDeals | 02:59, #17955 Garnier | Our own channel |

Deal Dibba and Loot Deals 24x7 still do not appear in the sidebar's loaded rows.

## Seen list

`data/tg-multi-seen.json` is unchanged.

## Freshness

No batch, so there was nothing to ping. The sitemap and `llms.txt` are unchanged.

## CEO audit (about 06:46 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.22s, `/offers` 0.08s, `/blog` 0.60s, `/sitemap.xml` 0.06s, `/feed.xml` 0.10s, `/api/deals` 0.30s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,332 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17955 (230 min old) | OK. Overnight lull, 5 source ticks in a row found 0 new |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 (#648, #649) | OK. Daily rule met; 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | Deals sitemap child pre-swap ISR copy (07:07 SITEMON re-checks). #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead | Carried |
