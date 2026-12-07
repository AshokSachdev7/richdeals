# INDEXNOW 2026-12-07d (~19:25 IST)

**IndexNow returned HTTP 200 for 57 urls.**

The window is the last 6 hours (about 13:25 to 19:25 IST), read from the DB:

| Bucket | Count | Selection |
|---|---|---|
| New LIVE deals | 46 | `createdAt` in the window: TG p/q/r, IFS i/j, DesiDime i/j |
| Repriced or refreshed deals | 5 | A PriceHistory row in the window on a deal created earlier: OnePlus Z3, Nord Buds 3R, Havells dryer, Kenstar air fryer, Solimo heater |
| Posts | 1 | `/blog/how-to-iron-woollen-sweater-shawl-jacket-steam-iron-india` |
| Hubs | 2 | `/blog`, `/guides` |
| Added by slug mode | 3 | `/`, `/offers`, `/sitemap.xml` |

- Deals are selected by `createdAt` plus PriceHistory, not `updatedAt`. `updatedAt` changes on every click (memory `deal-updatedat-is-clicks`), so it would flood the ping with unchanged pages.
- Every batch was also pinged at push time, so this is a catch-all re-submit.

## CEO audit

Unchanged since sitemon 12-07t (19:09):

- Prod 6/6 200.
- 0 PENDING, 0 null price or image.
- Newest deal #18533.
- Posts 531, 12-07 IST = 3.
- 0 coverless, 0 without SEO fields.
- 0 unpushed commits.
