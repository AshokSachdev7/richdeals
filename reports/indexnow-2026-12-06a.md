# INDEXNOW 2026-12-06a (~19:25 IST)

**IndexNow → HTTP 200 for 201 URLs.**

## What was submitted (last 6 hours)

| Set | Count | Source |
|---|---|---|
| Deals created | 78 | `deal.createdAt` ≥ now − 6h (TG, IFS and DesiDime ticks; newest is #18454) |
| Deals with a new PriceHistory row | 195 unique, which includes the 78 new ones | Reprices and re-verifications (top-100 refresh, repost reprices, comma and date repairs) |
| Posts created or updated | 3 | secret-santa-gifts-under-500-india-2026, fairy-lights-battery-vs-usb-vs-plug-in-which-to-buy-india, moisture-absorber-calcium-chloride-vs-silica-gel-vs-charcoal-india |
| Hubs added by slug mode | 3 | `/`, `/offers`, `/sitemap.xml` |

Deals whose only change was `updatedAt` were deliberately left out. `updatedAt` moves on every click ([[deal-updatedat-is-clicks]]), so it is not a content change.

Each tick had already pinged its own batch. This sweep resubmits the whole 6-hour window as one batch in case any single ping was dropped.

## CEO audit

| Check | Value |
|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 |
| LIVE / PENDING / EXPIRED | 17,822 / 0 / 482 |
| LIVE null price / null image | 0 / 0 |
| Broadcast cursor vs DB max | 18454 / 18454 |
| Unpushed commits | 0 before this report |
