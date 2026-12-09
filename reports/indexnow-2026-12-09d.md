# INDEXNOW 2026-12-09d (~20:00 IST)

**IndexNow → HTTP 200 for 62 urls.**

That covers 59 slugs from the last 6 hours, plus the 3 paths that slug mode adds (/, /offers, /sitemap.xml).

| Source | Slugs |
|---|---|
| New deals (createdAt within 6h): IFS 12-09j 26, DesiDime 12-09j 6, TG 12-09s 17 | 49 |
| Repriced older deals (PriceHistory row within 6h) | 9 |
| Posts (created or updated within 6h): #671 jump-starter-vs-jumper-cables | 1 |

The "updated" set comes from PriceHistory, not `deal.updatedAt`, because updatedAt churns with the click counter (memory deal-updatedat-is-clicks).

Everything had already been pinged once during its own tick. This is the 6-hour safety re-submit.

**CEO audit:** green as of sitemon 12-09t (5 min ago). Prod 6/6 200, 0 null price/image, 3 posts/day held, 0 unpushed.
