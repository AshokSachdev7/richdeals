# SCHEMA-AUDIT 2026-12-28a (04:43 IST), report only

250 production URLs fetched and every JSON-LD block parsed: 12 hubs, 180 deals (all 100 pins, the 16 other indexable deals, 64 other live deals that are new or were re-priced or re-checked in the last 24 hours), and 58 blog posts/guides (10 newest plus a spread across the archive).

"Visible" means page text with head, scripts, styles and comments removed.

## Results

| Group | URLs | Types besides Organization, WebSite | Result |
|---|---|---|---|
| `/` | 1 | ItemList (30) | OK |
| `/offers`, `/blog`, `/guides` | 3 | BreadcrumbList, CollectionPage | OK |
| `/stores/amazon`, `/stores/flipkart`, `/stores/myntra`, `/stores`, `/best`, `/freebies`, `/coupons`, `/categories` | 8 | BreadcrumbList, ItemList; FAQPage on 5 | OK |
| Deals | 180 | Product + Offer, BreadcrumbList, FAQPage | OK |
| Blog posts/guides | 58 | Article, BreadcrumbList; FAQPage on 57; HowTo on 6; ItemList on 1 | 1 low finding |

## Checks passed

- **Price**: schema price = DB price on 180/180; the same price is visible on the page and in the FAQ, and matches the H1 where the H1 has one. This compares our page with our own data; store prices were not re-read here.
- **Offer**: INR, absolute URL, InStock on 164 live and Discontinued on 16 expired deals. All 164 live deals have a `priceValidUntil` that has not passed. No ratings or reviews in the markup.
- **FAQPage**: every question and full answer is in the visible text.
- **BreadcrumbList**: positions in order, absolute URLs, names visible.
- **Article**: headline visible and 110 characters or fewer, dates valid, author and publisher present, all 58 images return 200.
- **Checker self-test**: with price, a question and a breadcrumb position altered after fetching, the checker flagged all three.

## Findings

1. **Low: two "best" posts show an older price than our own deal page.** The heading text also feeds ItemList schema. A scan of priced headings in every post, limited to sections linking exactly one deal, found only these two:
   - `/blog/best-tyre-inflators-under-1500-india-2026`: Lyrovo foot pump ₹869, deal #1817 says ₹825.
   - `/blog/best-air-fryer-under-6000-india-2026`: Havells Stellar Chef 5.5L ₹5,631, deal #4793 says ₹5,578.

   Re-read both on Amazon first, then correct post and deal together. #1817 has no price-check row for ₹825 (its last one is ₹869 on 22 July), so ₹825 may be stale too.
2. **Info: ItemList entries in posts carry names but no URL.** Valid Schema.org, but not usable for Google's list features. No action needed.
3. **Info: FAQPage and HowTo no longer produce Google rich results.** Harmless, keep.

## Findings from 27 December, now closed

- The 84 indexable deals due to lose `priceValidUntil` on 29 December: all 100 indexable deals now run to 3 January 2027 or later (82 of them to 9 January).
- `/guides` now has BreadcrumbList and CollectionPage.
- `/acnestar-anti-acne-pimple-patch-b0gw8xgtbq` (#14357) has `priceValidUntil` again.

Next deadline: `/larah-by-borosil-red-iris-opalware-dinner-set-b0c7mhhf96` on 3 January, then 13 deals on 7 January and 82 on 9 January.
