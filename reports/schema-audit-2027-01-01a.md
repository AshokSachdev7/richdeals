# SCHEMA-AUDIT 2027-01-01 (04:45-04:46 IST), report only

246 live URLs checked: 12 hubs, 175 deals (98 live indexable, 61 live noindex, 16 expired noindex), 59 posts. All 100 pinned deals are included.

**Result: no errors.** Schema price matches the database and the visible price on every deal that carries an offer. One Info finding.

## Results

| Group | URLs | Types | Result |
|---|---|---|---|
| Main hubs (`/`, `/offers`, `/blog`, `/guides`, `/stores/amazon`, `/stores/flipkart`) | 6 | Organization, WebSite plus: 3 BreadcrumbList + CollectionPage; 1 ItemList; 2 ItemList + BreadcrumbList + FAQPage | Pass |
| Other hubs (`/best`, `/freebies`, `/coupons`, `/stores/myntra`, `/stores`, `/categories`) | 6 | Organization, WebSite, BreadcrumbList, ItemList; 3 also FAQPage | Pass |
| Deals | 175 | Organization, WebSite, Product, BreadcrumbList, FAQPage | Pass |
| Posts | 59 | Organization, WebSite, Article, BreadcrumbList plus: 48 FAQPage; 9 FAQPage + HowTo; 1 FAQPage + ItemList; 1 no FAQPage | Pass, 1 Info |

## Checks passed

- JSON syntax, `@context`, `@type`, no placeholder text, no duplicate types.
- Canonical and breadcrumb match the page URL.
- FAQPage questions and answers match the visible copy.
- Product/Offer price against the database and the visible price.
- All 59 post images return 200.
- Three old post URLs redirect as intended: `amazon-coupons-offers-india-2026`, `flipkart-offers-coupons-how-to-save-india-2026`, `amazon-great-indian-festival-vs-flipkart-bbd`.

## Findings (Info)

1. `/blog/best-air-fryer-under-6000-india-2026`: 4 ItemList entries have no URL. The three posts with the same issue in the 31 December report were not flagged in this run; the post sample differs between runs, so this does not show they were fixed.
2. FAQPage (since May 2026) and HowTo (since September 2023) give no Google rich results. The markup is valid and matches visible copy, so keep it.

The checker's own self-test on a tampered copy last ran on 30 December, not today.

## Next priceValidUntil dates (98 live indexable deals)

| Date | Deals |
|---|---|
| 3 January | 1 |
| 7 January | 11 |
| 9 January | 81 |
| 10 January | 4 |
| 14 January | 1 |

The 81 deals dated 9 January need a price re-check before then.
