# INDEXNOW 2026-12-08a (~01:25 IST)

**IndexNow returned HTTP 200 for 50 urls.**

Window: the last 6 hours (about 19:25 IST on 12-07 to 01:25 IST on 12-08), read from the DB.

| Bucket | Count | Selection |
|---|---|---|
| New LIVE deals | 38 | `createdAt` in the window: TG u/v/w, IFS k/l, DesiDime k/l, TG 12-08a, IFS 12-08a, DesiDime 12-08a |
| Repriced or refreshed deals | 5 | A PriceHistory row in the window on a deal created earlier: AGARO car charger, Wonderchef Nutri-blend, OSCAR perfume combo, ZEBRONICS Jupiter, BSB mink blanket |
| Posts | 2 | `/blog/geyser-mcb-rating-16a-vs-20a-vs-32a-which-amp-india`, `/blog/thermal-innerwear-size-guide-snug-vs-loose-fit-india` |
| Hubs | 2 | `/blog`, `/guides` |
| Added by slug mode | 3 | `/`, `/offers`, `/sitemap.xml` |

Deals are selected by `createdAt` plus PriceHistory, not `updatedAt`, because `updatedAt` changes on every click. Every batch was already pinged when it was pushed; this tick re-submits the lot.

## CEO audit

Unchanged since sitemon 12-08b (01:09):

- Prod 6/6 200.
- 0 PENDING, 0 null price or image.
- Newest deal #18571.
- Posts 533, 12-08 IST = 2.
- 0 coverless, 0 without SEO fields.
- 0 unpushed commits.
