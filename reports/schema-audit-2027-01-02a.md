# SCHEMA-AUDIT 2027-01-02 (04:42 IST), report only

247 live URLs checked: 12 hubs, 176 deal pages (99 live indexable, 62 live noindex, 15 expired noindex) and 59 blog posts and guides. All 100 pinned deals are included.

**Result: no errors.** Schema price matches the database and the visible price on every deal that carries an offer. Two Info findings (ItemList entries without a URL, Markdown markers in one FAQ answer).

## Results

| Group | URLs | Types | Result |
|---|---|---|---|
| Main hubs (`/`, `/offers`, `/blog`, `/guides`, `/stores/amazon`, `/stores/flipkart`) | 6 | Organization, WebSite; BreadcrumbList on 5; CollectionPage on 3; ItemList on 3; FAQPage on 2 | OK |
| Other hubs (`/best`, `/freebies`, `/coupons`, `/stores/myntra`, `/stores`, `/categories`) | 6 | Organization, WebSite, BreadcrumbList, ItemList; FAQPage on 3 | OK |
| Deals | 176 | Organization, WebSite, Product, BreadcrumbList, FAQPage | OK |
| Posts and guides | 59 | Organization, WebSite, Article, BreadcrumbList; FAQPage on 58, HowTo on 10, ItemList on 2 | OK, 2 Info |

## Checks passed

- JSON syntax, `@context`, `@type`, no placeholder text, no duplicate types.
- Canonical and breadcrumb match the URL.
- Product/Offer price against the database and the visible price.
- FAQ answers against the visible copy. Two answers were flagged and read by hand; neither is a content mismatch. The Jio to Airtel flag was a false positive of the checker.
- All 59 post images return 200.

## Findings (Info)

1. ItemList entries without a URL, 4 each: `/blog/best-power-bank-under-1500-india-2026` and `/blog/best-isi-helmets-under-1000-india-2026`. The post sample changes between runs, so posts flagged earlier and absent here are not shown to be fixed.
2. `/blog/electric-blanket-safe-overnight-power-use-how-to-choose-india`: the FAQ schema answer on health problems keeps raw Markdown "- " markers where the page shows a bullet list. Same wording.

FAQPage and HowTo no longer give Google rich results (retired May 2026 and September 2023). The markup is valid and can stay.

The checker's own self-test on a tampered copy last ran on 30 December, not today.

## Next priceValidUntil dates (99 live indexable deals)

| Date | Deals |
|---|---|
| 3 January | 1 |
| 7 January | 11 |
| 9 January | 81 |
| 10 January | 4 |
| 14 January | 1 |
| 15 January | 1 |

The 81 deals dated 9 January need a price re-check before then.
