# Schema audit 2026-12-07 (~04:45 IST)

**32 URLs checked. 0 issues on any indexable page. 7 noindex legacy deals have no priceValidUntil (none of them is in the top-100).**

Method: `apps/api/_schema1119.cjs` (ld+json parse, Product/Offer, Offer price = DB price = visible ₹, INR, availability, priceValidUntil, BreadcrumbList, FAQ, Article).

| Group | Result |
|---|---|
| Hubs: `/`, `/offers`, `/blog`, `/stores/amazon` | 200, clean (Organization, WebSite, ItemList or CollectionPage, BreadcrumbList; FAQPage on /stores/amazon) |
| Newest 4 posts (newborn blanket, geyser 6.5 vs 8 bar, moisture absorber, fairy lights) | Article, BreadcrumbList and FAQPage present (plus HowTo on 2), 0 issues |
| LIVE deals in the list (for example #3498, #2321, #3492, #3593 and the newest #18485) | Offer matches the DB and the visible ₹, INR, InStock, priceValidUntil 12-14 to 12-20 |
| EXPIRED deals (#4142, #2440, #3506, #4188) | Offer `Discontinued` with no priceValidUntil, which is correct |
| **No priceValidUntil:** LIVE #14635, #11896, #11026, #16779, #16768, #16792, #16784 | Last price check is more than 14 days old. **None is in the top-100**, so all are noindex and out of the sitemap. Low impact |

**Top-100 Offer freshness:** 100/100 have priceValidUntil (sitemon 12-07e). Five pins fall inside 7 days of expiry about 12-12; recheck them then.

Note: `_schema1119.cjs` has a URL list frozen on 11-19. Its deal rows are the old pins, not the current GSC top-100. Rebuild it from `/deals/top-indexable` next time. This report changes nothing.
