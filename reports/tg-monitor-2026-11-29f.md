# TELEGRAM-DEAL-MONITOR tick: 2026-11-29f (about 05:44 IST)

**Result:** **0 new deals pushed.** No source group has posted since 11-29e: every group's last post is the same one read at 04:44. No rows changed, so there was nothing to ping on IndexNow.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (tab 0, healthy). No chat was opened, because no group had a post newer than the 11-29e read. The `t.me/s` fallback was not needed.
- **Last post per group (all already handled):**

  | Group | Last post |
  |---|---|
  | SB Loots | 02:32, channel-notification promo, skipped in 11-29c |
  | CoolzTricks | 01:00, Cocosutra (`amzn.to/4kIb5Wv`), rejected in 11-29b |
  | Dealzone | 00:27, GAP multi-link, skipped |
  | Dealdost | 23:57, Boldfit duffel = #17845 |
  | ONLINE SHOPPING DEALS | 21:39, BSM Sports cricket bat, same post as 11-29d/e |
  | Rogerkart | 20:15, Parachute shampoo via rogerkart.com |
  | Hidden Loot | 10:23, Swiggy |
  | IFS Tips | Thu |
  | OMG | Wed |
  | INDIAN CHEAP DEALS | Oct 29 |
  | NonStopDeals | Oct 5 |

  Loot Deals 24x7 and Deal Dibba are still inactive or missing from the sidebar. Our RichDeals channel's last broadcast was 03:04 (#17859 Symbol thermal wear).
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

## CEO audit (about 05:44 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.08s, `/blog` 0.60s, `/sitemap.xml` 0.08s, `/feed.xml` 0.07s, `/api/deals` 0.10s, all 200 | OK. `/blog` is back to normal after the 1.03s probe in sitemon 11-29f |
| LIVE / PENDING_REVIEW / null price / null image | 17,252 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17859 (162 minutes old) / 17859 | OK, the cursor matches the newest deal. Overnight lull: all three sources found 0 fresh since 03:02 |
| Posts on 11-29 (IST) | 1 / 514 total / coverless 0 | OK. CONTENT-SEO at about 06:39 IST should bring it to 2 |
| Unpushed commits | 0 before this report | OK |
| Still open | 11-26 IST had 0 posts (outage gap, history). The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. #16177 has no `priceValidUntil` | Carried |
