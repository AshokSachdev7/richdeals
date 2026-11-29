# TELEGRAM-DEAL-MONITOR tick: 2026-11-29g (about 06:45 IST)

**Result:** **0 new deals pushed.** No source group has posted since 11-29f. Every group's last post is the same one read at 04:44 and 05:44. No rows changed, so there was nothing to ping on IndexNow.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (tab 0, healthy). No chat was opened, because no group had a newer post.
- **Stale-client check:** no connection or updating banner, and `navigator.onLine` is true. The public `t.me/s/coolztricks` preview's newest post is 2026-11-28T19:30:48Z (01:00 IST), the same post the sidebar shows. So this is an overnight lull, not a frozen tab. The `t.me/s/dealdost` preview stops at Oct 7, a different or old public username, so it isn't used. The `t.me/s/dealdibba` preview's newest post is Nov 15.
- **Last post per group (all already handled):**

  | Group | Last post |
  |---|---|
  | SB Loots | 02:32, channel-notification promo, skipped in 11-29c |
  | CoolzTricks | 01:00, Cocosutra (`amzn.to/4kIb5Wv`), rejected in 11-29b |
  | Dealzone | 00:27, GAP multi-link, skipped |
  | Dealdost | 23:57, Boldfit duffel = #17845 |
  | ONLINE SHOPPING DEALS | 21:39, BSM Sports cricket bat, same post as 11-29d/e/f |
  | Rogerkart | 20:15, Parachute shampoo via rogerkart.com |
  | Hidden Loot | 10:23, Swiggy |
  | IFS Tips | Thu |
  | OMG | Wed |
  | INDIAN CHEAP DEALS | Oct 29 |
  | NonStopDeals | Oct 5 |

  Loot Deals 24x7 and Deal Dibba are still missing from the sidebar. Our RichDeals channel's last broadcast was 03:04 (#17859 Symbol thermal wear).
- **Shortlinks:** none to resolve.

## Pushed

None.

## Rejects and skips

None, because there were no new posts.

## Freshness

- **IndexNow:** not needed, because no rows were created or changed.
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** unchanged at 5,960 entries.

## CEO audit (about 06:47 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.23s, `/offers` 0.09s, `/blog` 0.53s, `/sitemap.xml` 0.08s, `/feed.xml` 0.09s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,242 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17859 (224 minutes old) / 17859 | OK, caught up. Overnight lull across all sources. deal-ingest runs at about 06:53 IST |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met (blog 11-29b, id 647) |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The top-100 cache turnover gets rechecked at SITEMON 07:07 IST. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides) | Carried |
