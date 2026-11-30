# TELEGRAM-DEAL-MONITOR tick: 2026-11-30f (about 05:43 IST)

**Result:** **0 new deals.** The sidebar matches 11-30e (04:44 IST) row for row: no group has posted anything since then. Nothing was pushed, so there was no IndexNow ping.

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. One `browser_evaluate` over `.chat-list .ListItem.Chat` read the newest post from every group. Playwright was healthy, so the `t.me/s` fallback was not needed.

| Group | Newest post | Status |
|---|---|---|
| SB Loots And Deals | 02:34, a "missed some loots" settings promo | Not a deal |
| Dealzone | 12:53 AM, Sony speaker `link.amazon/B0cFVZQJ3` | Already handled (#17944, 11-30b) |
| Rogerkart Deals | 12:21 AM, "Upto 70% off Lakme" | Skip: category post |
| CoolzTricks Official | 12:11 AM, "Upto 94% off Popwings / Rangriti" | Skip: category post |
| Dealdost | 11:32 PM, Anjeer 1 kg | Already handled (grocery, 11-30a) |
| INDIAN CHEAP DEALS | 08:51 AM (29th), RR geyser | Already handled (#17904) |
| ONLINE SHOPPING DEALS | Sun, Treo lunch box | Old, already handled |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS, NonStopDeals | Swiggy, Instamart, credit card, Caprese category | Old or not a product |
| RichDeals | 02:59, #17955 Garnier | Our own channel |

Deal Dibba and Loot Deals 24x7 do not appear in the sidebar's loaded rows. They have been inactive for a while.

## Seen list

`data/tg-multi-seen.json` is unchanged.

## Freshness

No batch, so there was nothing to ping. The sitemap and `llms.txt` are unchanged.

## CEO audit (about 05:43 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.08s, `/blog` 0.56s, `/sitemap.xml` 0.08s, `/feed.xml` 0.10s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,335 / 470 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17955 (168 min old) / 17955 | OK, caught up. Overnight lull |
| Posts | 516 total, 0 coverless, 0 SEO-less, 1 on 11-30 (IST) | OK. The 06:39 CONTENT-SEO tick covers the second post |
| Unpushed commits | 0 before this report | OK |
| Still open | #12963 `priceValidUntil` expires 12-01, so reprice it today (the 05:58 SEO-AUDIT-FIX tick takes it). GSC top four (#2321, #3492, #3506, #4188) expire 12-07. Re-pin 10 GSC slots (due 11-30). #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead | Carried |
