# TELEGRAM-DEAL-MONITOR tick: 2026-11-29h (about 07:44 IST)

**Result:** **0 new deals pushed.** No source group has posted since 11-29g. Every group's last post is the same one read at 04:44, 05:44 and 06:45. No rows changed, so there was nothing to ping on IndexNow.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (tab 0, healthy). No chat was opened, because no group had a newer post.
- **Stale-client check:** `navigator.onLine` is true and there is no connection banner. The public `t.me/s/coolztricks` preview's newest post is still 2026-11-28T19:30:48Z (01:00 IST), the same post the sidebar shows. So this is an overnight lull, not a frozen tab.
- **Last post per group (all already handled):**

  | Group | Last post |
  |---|---|
  | SB Loots | 02:32, channel-notification promo, skipped |
  | CoolzTricks | 01:00, Cocosutra (`amzn.to/4kIb5Wv`), rejected in 11-29b |
  | Dealzone | 00:27, GAP multi-link, skipped |
  | Dealdost | 23:57, Boldfit duffel = #17845 |
  | ONLINE SHOPPING DEALS | 21:39, BSM Sports cricket bat, same post as 11-29d–g |
  | Rogerkart | 20:15, Parachute shampoo via rogerkart.com |
  | Hidden Loot | 10:23, Swiggy |
  | IFS Tips | Thu |
  | OMG | Wed |
  | INDIAN CHEAP DEALS | Oct 29 |
  | NonStopDeals | Oct 5 |

  Loot Deals 24x7 and Deal Dibba are still missing from the sidebar. Our RichDeals channel's last broadcast was 03:04 (#17859).
- **Shortlinks:** none to resolve.

## Pushed

None.

## Freshness

- **IndexNow:** not needed, because no rows were created or changed. The INDEXNOW 11-29b tick at 07:16 already re-pinged the 6h window (HTTP 200, 89 URLs).
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request.
- **Seen list:** unchanged at 5,960 entries.

## CEO audit (about 07:46 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.26s, `/offers` 0.08s, `/blog` 0.60s, `/sitemap.xml` 0.08s, `/feed.xml` 0.11s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,242 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17859 (282 minutes old) / 17859 | OK, caught up. Overnight lull across all sources. deal-ingest runs at about 08:53 IST, desidime at about 08:26 IST |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides) | Carried |
