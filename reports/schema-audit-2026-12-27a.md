# SCHEMA-AUDIT 2026-12-27a (~04:45 IST), report only

144 production URLs fetched and every JSON-LD block parsed: 6 hubs, all 100 indexable deals, the 6 newest live deals, 2 expired deals, and 30 blog posts/guides (6 newest plus 24 spread across the archive).

"Visible" means page text with `<script>`, `<style>`, `<head>` and comments removed. Earlier audits searched the whole HTML, which includes the JSON-LD itself, so their visible-match result proved less than it said.

## Results

| Group | URLs | Types | Result |
|---|---|---|---|
| `/` | 1 | Organization, WebSite, ItemList | OK |
| `/offers`, `/blog` | 2 | Organization, WebSite, BreadcrumbList, CollectionPage | OK |
| `/stores/amazon`, `/stores/flipkart` | 2 | Organization, WebSite, ItemList, BreadcrumbList, FAQPage | OK |
| `/guides` | 1 | Organization, WebSite | No BreadcrumbList or CollectionPage (finding 2) |
| Deals | 108 | Organization, WebSite, Product + Offer, BreadcrumbList, FAQPage | 107 OK, 1 without `priceValidUntil` (finding 3) |
| Blog posts/guides | 30 | Organization, WebSite, Article, BreadcrumbList; FAQPage on 29; HowTo on 4 | OK |

## Checks

- **Price**: schema price = DB price = price shown in the buy box on 108/108. A price in the H1, where present, also matches. This compares our page with our own data; store prices were not re-read.
- **Offer**: INR, numeric price, absolute URL, valid `validFrom`, InStock for live and Discontinued for expired.
- **FAQPage**: every question and every full answer is in the visible text; all 108 deal FAQs state the same price as the Offer.
- **BreadcrumbList**: positions in order, absolute URLs, names visible.
- **Article**: headline visible and 110 characters or fewer, valid dates, modified not before published, author and publisher present, image returns 200.
- **All blocks**: valid JSON, `@context` and `@type` present, no placeholder text, canonical correct.

## Findings

1. **Due 2026-12-29: 84 of the 100 indexable deals reach the end of their price validity.** Their last recorded price check was 2026-12-15 (73 Amazon, 11 Flipkart). After 14 days without a new check the page drops `priceValidUntil`, by design. The Offer stays valid without it, since the field is recommended rather than required. The fix is a real price re-read on the store pages with a new PriceHistory row, not a date change.
2. **Low: `/guides` has no BreadcrumbList or CollectionPage**, unlike `/blog` and `/offers`. It has no visible breadcrumb either, so both should be added together.
3. **Low: `/acnestar-anti-acne-pimple-patch-b0gw8xgtbq` (#14357) has no `priceValidUntil`.** Its last check was 2026-12-06, so the page is behaving correctly. Include it in the re-read above.
4. **Info: FAQPage and HowTo no longer produce Google rich results** (FAQ since May 2026, HowTo since September 2023). Harmless, keep.

## Flags checked and dismissed

- "Placeholder" on 4 pages: the pattern `NaN` matched inside ordinary words. A strict re-check found none.
- "Hidden" HowTo step on 2 posts: an encoded apostrophe (`&#39;`) broke the comparison. Both steps are on the page.
