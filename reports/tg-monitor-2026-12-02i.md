# TELEGRAM-DEAL-MONITOR tick: 2026-12-02i (about 08:44 IST)

**Result:** **0 new.** The source sidebar is unchanged since 12-02f/g/h: every group's newest post is the same one already judged. Nothing pushed, so IndexNow n/a. The sidebar is live, not stale: the RichDeals row shows the 08:34 broadcast of #18253 (Van Heusen).

## Sidebar read (Playwright, profile richDeals, one eval)

| Group | Newest post | Verdict |
|---|---|---|
| SB Loots And Deals | 02:32 | Channel-settings promo, rejected in 12-02f |
| Dealzone | 00:49 | Cello category coupon, not a single product |
| Rogerkart Deals | 00:32 | Handled in an earlier tick |
| CoolzTricks Official | 00:30 | Two links (briefs + trunks), multi-product |
| ONLINE SHOPPING DEALS | 12-01 20:09 | Handled in an earlier tick |
| Dealdost | 12-01 19:00 | Flipkart category loot |
| Hidden Loot Deals & Offers | 12-01 17:31 | Paytm recharge, junk |
| IndiaFreeStuff Tips & Tricks | 12-01 11:27 | Zepto search loot, junk |
| INDIAN CHEAP DEALS | 12-01 08:51 | Handled in an earlier tick |
| OMG LOOTDEALS | Wed | Credit card promo, junk |
| NonStopDeals, Loot Deals 24x7, Deal Dibba | not in the loaded sidebar | Inactive (carried) |

## Freshness

| Check | Result |
|---|---|
| IndexNow | n/a, no deals pushed |
| Sitemap | No change |
| `llms.txt` | `force-dynamic`, current per request |

## CEO audit (about 08:44 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.20s, `/offers` 0.13s, `/blog` 0.62s, `/sitemap.xml` 0.05s, `/feed.xml` 0.09s, `/api/deals` 0.09s, all 200 | OK (`/blog` back to normal after 1.95s at 08:31) |
| LIVE / PENDING_REVIEW / EXPIRED | 17,630 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18253 / 18253, caught up | OK |
| Posts | 521, 0 coverless, 0 SEO-less. 12-01 IST = 2. 12-02 IST = 2 | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- 82 top-100 pins reach 7 days of `priceValidUntil` on 12-06. Reprice them with PriceHistory rows before then.
- The IFS redirector is dead. The thumb-id fallback finds Amazon only, so Flipkart cards are lost.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`. The pid could be rebuilt into a `/p/itm` URL.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- Tooling: the `reticle` MCP server failed to connect this session. It is not used by any cron.
