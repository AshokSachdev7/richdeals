# INDEXNOW tick: 2026-12-02b (about 07:16 IST)

**Result:** **HTTP 200 for 9 urls**: 6 slugs plus 3 hubs (`/`, `/offers`, `/sitemap.xml`). Sent in slug mode of `apps/api/scripts/indexnow-ping.mjs`, which printed `DONE: IndexNow -> HTTP 200 for 9 urls`.

## Window

2026-12-01T19:46:15Z → 2026-12-02T01:46:19Z (01:16 → 07:16 IST), starting where 12-02a ended. Same rules as before: new LIVE deals by `createdAt`, repriced LIVE deals by `PriceHistory.postedAt` (never `Deal.updatedAt`, which is the click counter), and posts by `createdAt` or `updatedAt`. Each ingest and blog tick already pinged its own batch; this sweep re-sends the whole window as a catch-all.

| Bucket | Count | IDs |
|---|---|---|
| New LIVE deals | 5 | #18247–#18251 (overnight lull: tg-monitor, DesiDime) |
| Repriced LIVE deals | 0 | none |
| Posts | 1 | #653 `/blog/how-to-choose-replacement-laptop-charger-voltage-watt-pin-india` |

## CEO audit (about 07:16 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.22s, `/offers` 0.11s, `/blog` 0.60s, `/sitemap.xml` 0.09s, `/feed.xml` 0.09s, `/api/deals` 0.12s, all 200 | OK |
| LIVE / PENDING_REVIEW | 17,628 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18251, 0.76 h old | OK |
| Posts | 521, 0 coverless, 0 SEO-less. 12-01 IST = 2; 12-02 IST = 2 | OK |
| Unpushed commits | 0 before this report | OK |

## Slugs pinged (6)

```
belkin-soundform-usb-c-wired-anc-earphones-b0frssk19j
nike-brasilia-9-5-medium-backpack-24l-b09nr856yy
razer-viper-v3-pro-wireless-gaming-mouse-white-b0cvrtt6l1
sos-nutrition-whey-protein-weight-gainer-1kg-chocolate-pslggfhh3pxqxxgy
ugreen-240w-usb-c-to-usb-c-cable-1m-b0bhy76y1k
blog/how-to-choose-replacement-laptop-charger-voltage-watt-pin-india
```

## Still open (carried)

- 82 top-100 pins reach 7 days of `priceValidUntil` on 12-06. Reprice them with PriceHistory rows before then.
- The IFS redirector is dead (12-01k through 12-02d). The thumb-id fallback finds Amazon only, so Flipkart cards are lost.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
