# INDEXNOW tick: 2026-11-30a (about 01:16 IST)

**Result:** **HTTP 200, 42 URLs**: 39 slugs plus 3 hubs (, , ). Run in slug mode with .  was not used.

## Window

The window is the 6h ending at the tick: 2026-11-29T13:46Z to 19:46Z (19:16–01:16 IST). It starts exactly where indexnow 11-29d ended.

| Bucket | Count | How it was selected |
|---|---|---|
| New LIVE deals | 24 |  in the window and status LIVE: #17920–17943 (tg-monitor, desidime 11-30a, ingest 11-30a) |
| Repriced LIVE deals | 14 | A  row in the window, the deal is LIVE, and it is not new: #649, 1530, 2952, 4351, 8822, 8897, 9184, 9386, 11377, 12862, 13496, 14657, 15850, 17687.  was not used, because it is the click counter |
| Posts | 1 | #648, passed as  so slug mode maps it to  and not a 404 root path |

Every new deal and the post were already pinged in their own batch. This tick is the catch-all re-ping.

## Slugs pinged (39)

\
## Spot check on prod

The first 3 deal slugs and  all return 200.

## CEO audit (about 01:16 IST)

| Check | Value | Status |
|---|---|---|
| Prod |  0.16s,  0.08s,  0.49s,  0.05s,  0.08s,  0.08s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,323 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17943 (17 min old) / 17943 | OK, caught up |
| Posts | coverless 0 / 1 on 11-30 (IST) | OK. The 06:39 tick covers the second post |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots (due 11-30). #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead | Carried |
