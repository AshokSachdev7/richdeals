# TELEGRAM-DEAL-MONITOR tick: 2026-11-30i (about 08:45 IST)

**Result:** **0 new deals.** One new source post since 11-30h: SB Loots, Axe Excite 3-in-1 wash. It is already LIVE as #2952 at the same price, so nothing was pushed, nothing was repriced and there was no IndexNow ping.

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. One `browser_evaluate` over `.chat-list .ListItem.Chat` read the newest post from every group. Playwright was healthy, so the `t.me/s` fallback was not needed.

| Group | Newest post | Status |
|---|---|---|
| SB Loots And Deals | 08:41, "Axe Excite 3 In 1 Body, Face & Hair Wash 250ml @83. Min 2" `amazn.lt/xXdMPlxF` | **Duplicate, price verified** (see below) |
| Hidden Loot | 10:23 (29th), Swiggy Black Friday coupon | Not a product |
| INDIAN CHEAP DEALS | 08:51 AM (29th), RR geyser | Already handled (#17904) |
| Dealzone | 12:53 AM, Sony speaker | Already handled (#17944) |
| Rogerkart Deals | 12:21 AM, "Upto 70% off Lakme" | Skip: category post |
| CoolzTricks Official | 12:11 AM, Popwings / Rangriti | Skip: category post |
| Dealdost | 11:32 PM, Anjeer 1 kg | Already handled (grocery, 11-30a) |
| ONLINE SHOPPING DEALS, IndiaFreeStuff Tips, OMG LOOTDEALS, NonStopDeals | Various | Old or not a product |
| RichDeals | 08:39, #17961 Zebronics | Our own channel |

Deal Dibba and Loot Deals 24x7 still do not appear in the sidebar's loaded rows.

## Axe Excite duplicate check

| Step | Result |
|---|---|
| Shortlink | `amazn.lt/xXdMPlxF` resolves to `/dp/B0BHTPYRPW?tag=bhavesh015-21` |
| Seen array | Not present before this tick |
| DB | LIVE #2952 `axe-excite-3-in-1-body-face-hair-b0bhtpyrpw`, ₹83 |
| PDP (logged-in tab, `#corePriceDisplay .a-price-whole`) | ₹83, In stock, add-to-cart present. The `.a-text-price` value ₹33.52 is the per-100ml unit rate, not an MRP |
| Action | None. The price matches, so no reprice and no PriceHistory row |

## Seen list

`data/tg-multi-seen.json` gained `B0BHTPYRPW` and `amazn.lt/xXdMPlxF` (6,103 entries).

## Freshness

No batch, so there was nothing to ping. The sitemap and `llms.txt` are unchanged.

## CEO audit (about 08:45 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.19s, `/offers` 0.09s, `/blog` 0.54s, `/sitemap.xml` 0.08s, `/feed.xml` 0.08s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,338 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17961 (15 min old) | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead. DesiDime homepage gave 0 cards in 11-30e (watch) | Carried |
