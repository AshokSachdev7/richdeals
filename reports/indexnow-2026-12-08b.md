# INDEXNOW 2026-12-08b (~07:25 IST)

**IndexNow returned HTTP 200 for 72 urls.**

The window is the last 6 hours (about 01:25 to 07:25 IST), read from the DB.

| Bucket | Count | Selection |
|---|---|---|
| New LIVE deals | 7 | `createdAt` in the window: IFS 12-08b (6) and TG 12-08c (GAP polo) |
| Repriced or refreshed | 51 | A PriceHistory row in the window on an older deal. Mostly the 47 top-100 pins re-verified by seo-audit-fix 12-08, plus the 4 IFS 12-08b reprices |
| EXPIRED with a recent update | 9 | The 5 unavailable top-100 pins expired by seo-audit-fix, plus 4 older expired rows touched in the window (`updatedAt` also moves on clicks). Expired pages stay live with the banner, so re-submitting them is correct |
| Posts | 0 | None in the window. The last posts were 00:31 IST, already pinged |
| Hubs | 2 | `/blog`, `/guides` |
| Added by slug mode | 3 | `/`, `/offers`, `/sitemap.xml` |

## CEO audit

Unchanged since sitemon 12-08h (07:09):

- Prod 6/6 200.
- 0 PENDING, 0 null price or image.
- Newest deal #18578 (overnight lull).
- Posts 533 (12-08 IST = 2).
- Top-100 pvu 100/100 with 0 under 7 days.
- 10/10 crons.
- 0 unpushed commits before this report.
