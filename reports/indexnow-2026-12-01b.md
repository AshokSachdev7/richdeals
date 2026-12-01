# INDEXNOW tick: 2026-12-01b (about 07:16 IST)

**Result:** **HTTP 200 for 8 urls**: 5 slugs plus 3 hubs (`/`, `/offers`, `/sitemap.xml`). Sent in slug mode of `apps/api/scripts/indexnow-ping.mjs`, which printed `DONE: IndexNow -> HTTP 200 for 8 urls`.

## Window

2026-11-30T19:46:16Z → 2026-12-01T01:46:17Z (01:16 → 07:16 IST), starting where 12-01a ended. The collector is the 12-01a one with the window moved (scratchpad only, not committed). It picks up:

- new LIVE deals, by `createdAt`;
- repriced LIVE deals, by `PriceHistory.postedAt` (never `Deal.updatedAt`, which is the click counter);
- posts, by `createdAt` or `updatedAt`.

The overnight lull means a small batch.

| Bucket | Count | IDs |
|---|---|---|
| New LIVE deals | 1 | #18070 (tg-monitor) |
| Repriced LIVE deals | 3 | #3366, #6422, #17856 |
| Posts | 1 | #651 `moka-pot-vs-capsule-vs-espresso-machine-india` (blog 12-01b; already pinged at insert, sent again here) |

## Slugs pinged (5)

```
himalaya-erina-ep-shampoo-200ml-tick-flea-dogs-cats-b073rvf88p
cello-h2o-stainless-steel-water-b07f5sl8hr
odonil-neem-bathroom-toilet-air-freshener
solimo-chabelle-cushion-covers-set-of-5-16x16-b08vhpd4jf
blog/moka-pot-vs-capsule-vs-espresso-machine-india
```

## CEO audit (about 07:07 IST, SITEMON 12-01h)

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,447 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18070; cursor 18070 = DB max | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Crons | 9 / 9 | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback covers part of it.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
