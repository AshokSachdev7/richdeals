# SCHEMA-AUDIT 2026-12-30 (04:41-04:44 IST), report only

247 live URLs checked: 12 hubs, 176 deals, 59 posts. The deals are the 100 pinned pages (84 live and indexable, 16 expired and noindex), 16 more live indexable deals and 60 live noindex deals, so all 100 indexable live deals are covered. No fixes were made.

"Visible" means page text with head, scripts, styles and comments removed.

## Results

| Group | URLs | Types besides Organization, WebSite | Result |
|---|---|---|---|
| Hubs | 12 | 3 BreadcrumbList + CollectionPage; 3 BreadcrumbList + ItemList; 5 BreadcrumbList + ItemList + FAQPage; 1 ItemList only | No finding |
| Deals | 176 | Product, BreadcrumbList, FAQPage on all | No finding |
| Posts | 59 | Article + BreadcrumbList on all; FAQPage on 58, HowTo on 10, ItemList on 4 | 4 Info |

## Checks passed

- Deals: schema price compared with the database price and the visible price, plus offer, FAQ and breadcrumb checks. Nothing was flagged.
- Post images: 59 checked, no failure.
- Self-test: the tampered copies seen in the output (breadcrumb position, hidden FAQ question, wrong price) were caught. That output was cut, so the total is not recorded.
- The FAQ leak from the 29 December audit: re-read on the free face wash post, where the last FAQ answer now stops at the answer. The other affected posts were not re-read by hand; they use the same page code and the main run did not flag them.

## Findings

1. Info: ItemList entries without a URL in 4 posts: `best-shoe-racks-for-home-india-2026` (4), `airline-safe-cabin-trolley-bags-under-2500-india-2026` (3), `best-badminton-rackets-kits-under-1000-india-2026` (4), `best-time-to-buy-electronics-india-2026` (4).
2. Info: FAQPage and HowTo no longer give Google rich results. The markup matches visible text, so keep it.
3. Info: three old post URLs redirect to their merged posts, as intended: `companies-that-give-free-samples-in-india`, `best-credit-cards-india-2026-online-shopping`, `flipkart-big-billion-days-2026-guide`.

A separate check of prices in post lists showed only budget-range heading mismatches in the part of the output that was read. That output was cut, so it is not a full count.

## Next `priceValidUntil` dates (100 indexable live deals)

1 on 3 January 2027 (Larah Red Iris dinner set), 12 on 7 January, 81 on 9 January, 5 on 10 January, 1 on 11 January.
