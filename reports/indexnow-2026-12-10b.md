# INDEXNOW 2026-12-10b (~07:25 IST)

**IndexNow returned HTTP 200 for 19 urls.**

That covers 16 slugs from the last 6 hours (01:25 → 07:25 IST), plus the 3 paths that slug mode adds (/, /offers, /sitemap.xml).

| Source | Slugs |
|---|---|
| New deals (createdAt within 6h): IFS 12-10b 7, DesiDime 12-10b 1 | 8 |
| Repriced older deals (PriceHistory within 6h): IFS 12-10b Havells, ETSAP, Panasonic | 3 |
| EXPIRED rows touched within 6h | 5 |
| Posts | 0 (#672 and #673 went live about 00:35, before this window, and were pinged by indexnow 12-10a) |

**On the 5 EXPIRED rows:** 2 are the DesiDime 12-10b expiries (Durafit walkpad, Ant Trigger charger). The other 3 are older EXPIRED rows whose `updatedAt` moved from click-counter churn (memory deal-updatedat-is-clicks). Re-pinging them is harmless: it just tells crawlers their noindex/EXPIRED state again. The set was added this tick so that status changes get pinged, not only creations.

The window is light because of the overnight source drought (see sitemon 12-10h).

**CEO audit:** green per sitemon 12-10h (07:09). Prod 6/6 200, 18,042 LIVE, 0 null price/image, 12-10 at 2 posts, broadcast caught up, 0 unpushed.
