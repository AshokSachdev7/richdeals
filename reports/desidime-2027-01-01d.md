# DesiDime ingest, 1 Jan 2027 (d), 06:29 IST tick

**Result: 0 new deals. The `/new` page is readable again after the 04:31 block, but it held nothing publishable.**

| Step | Result |
|---|---|
| `/new` | HTTP 200, 412,979 bytes |
| Homepage | 0 cards, 5,119 bytes (same size as the earlier Cloudflare challenge page; body not inspected) |
| Cards discovered | 16 |
| Dropped by the junk and store filters | 15 |
| Left | 1, Zoff chilli powder 100 g: grocery, and its link did not resolve to a product |
| Fresh products | 0 |
| Published | 0, so no product page check, push or IndexNow ping was needed |

The homepage was not retried. The next tick reads it again as usual.

## CEO audit (06:32)

| Check | Result |
|---|---|
| `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals` | all 200, slowest 0.53 s |
| Deals | 19,906 live, 818 expired, 0 pending, 0 null price, 0 null image |
| Added today (IST) | 6 deals, 1 post |
| Posts without cover or SEO fields | 0 |
| Broadcast cursor | 20874, equal to the newest deal |
| Unpushed commits | 0 |
| Disk C: | 41 GB free |
