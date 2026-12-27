# SEO-GROWTH 2026-12-27f (15:53 IST) — slot B, CTR fix

## GSC finding (28 days, 11-28 → 12-25)

4 clicks and 243 impressions by page. **Only `/stores/flipkart` meets the slot filter** (at least 20 impressions, CTR under 1%): 20 impressions, 0 clicks, position 64.6. Its title, description and FAQs were rewritten at 03:49 today (27b), and GSC data ends 12-25, so the effect is not visible yet. No title or description was changed this tick.

| Page | Impressions | Position | Why left alone |
|---|---|---|---|
| `/` | 53 | 40.2 | 3 clicks, CTR 5.7%, passes |
| Pressure-cooker post | 15 | 4.7 | Under 20; title changed 12-24 |
| `/freebies` | 12 | 62.7 | Under 20 |
| Curd post | 11 | 73.9 | Under 20 |
| Free-samples post | 9 | 38.7 | Under 20 |
| Thermal post | 6 | 2.3 | Under 20; title changed 12-24 |

## Fix shipped: deal links that opened the credit-card page

`/offers` is the credit-card and signup-bonus page, but three links with deal wording pointed to it. All three now go to `/`, the deals listing.

- 404 page: "All live deals"
- Store pages with no live deals: "Browse all live deals"
- The four `/alternatives/*` pages: "Today's top deals"

This is a navigation fix. It is not expected to move CTR in search.

## Ship

- Commit 70d3ff87, deployed (api 200). New links confirmed in live HTML on a 404 page, `/stores/skinn` and all four alternatives pages.
- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals`, `/alternatives` all 200.
- IndexNow 200 and Bing 200 for the 4 alternatives URLs. Empty store pages were not pinged.

## Closed

- The unsupported freshness claims listed as open in 27b were already fixed in b7b222ad.

## Open

- About 570 blog links use `/offers`; those with deal wording have the same problem. Next step: count them by anchor text in slot C.
- Re-measure the pressure-cooker and thermal titles from 12-28, and `/stores/flipkart` once GSC covers the days after 12-27.
