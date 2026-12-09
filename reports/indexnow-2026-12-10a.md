# INDEXNOW 2026-12-10a (~01:25 IST)

**IndexNow returned HTTP 200 for 51 urls.**

That covers 48 slugs from the last 6 hours (19:25 → 01:25 IST), plus the 3 paths that slug mode adds (/, /offers, /sitemap.xml).

| Source | Slugs |
|---|---|
| New deals (createdAt within 6h): IFS 12-09k 8, IFS 12-09l 8, IFS 12-10a 7, DesiDime 12-09k 4, l 1, 12-10a 2, TG 12-09t 2, u 1, w 3, 12-10a 1 | 37 |
| Repriced older deals (PriceHistory row within 6h) | 9 |
| Posts (created or updated within 6h): #672 BLDC chimney, #673 purifier running cost | 2 |

The "updated" set comes from PriceHistory, not `deal.updatedAt`, which churns with clicks.

Everything had already been pinged once in its own tick. This is the 6-hour safety re-submit.

**CEO audit:** green per sitemon 12-10b (01:09). Prod 6/6 200, 18,036 LIVE, 0 null price/image, 12-10 at 2 posts, broadcast caught up, 0 unpushed.
