# RichDeals organic search review, 2 January 2027

## Baseline

Google Search Console domain property richdeals.in, Web, final data, all devices and countries. Compare consecutive 28-day periods in Search Console dates. The property total counts clicks and impressions independently of grouped page rows.

| Window | Clicks | Impressions | Average position | India impressions |
| --- | ---: | ---: | ---: | ---: |
| 6 Nov to 3 Dec 2026 | 1 | 155 | 58.2 | 143 |
| 4 to 31 Dec 2026 | 7 | 167 | 35.9 | 126 |

Six clicks went to the homepage and one to /guides. Of the current 575 blog URLs, 48 appeared in the second period's page rows with 119 impressions and zero clicks. Of those, 36 had only one or two impressions. The inventory includes guides published after that period. A missing performance row does not establish index status.

## Coverage

[Page evidence](gsc-inspection-2027-01-02.csv) covers every article in the live blog sitemap, excluding the two hubs. URL Inspection was read-only and captured Google's recorded status before changes. Of 575 URLs, 189 were indexed, 247 unknown, 120 discovered but unindexed and 19 crawled but unindexed. No conflicting Google-selected canonical was returned. September 2026 by UTC publication date had 77 unknown and 16 discovered out of 93, with none indexed. In comparison, 50 of 76 December articles were indexed. Publication month alone cannot establish why.

Direct HTML checks returned 563 successful responses and 12 temporary 502s during deployment. All 12 passed on retry. All 575 final observations had HTTP 200, one H1, a self-canonical and no observed noindex. This crawl spanned releases. It does not reproduce Googlebot rendering or establish continuous uptime. Both sitemaps were reported by Google with zero errors and warnings.

## Changes and checks

- Grouped all 575 links under eight topics on /guides. The archive remains server-rendered. Added links from blog listing and articles.
- Added a checkout price comparison to /stores/flipkart and six relevant guides. Mobile Chrome at 390 px showed no horizontal overflow. A 2,000 rupee item minus 100 plus 79 produced 1,979, correctly 59 more than 1,920. Discounts above the price returned a validation message.
- Switched listings to the existing lite endpoint. Responses measured 458,081 versus 5,223,248 uncompressed bytes. All 599 records matched in order and all fields except body content. Reading time is hidden on cards lacking text. Both production builds passed. The oversized cache warning disappeared on the second build.
- Two overlapping Flipkart articles now address price comparison and coupon thresholds separately. Added a price log, batch sizing and thermal chart examples. Updated indexed articles with contextual links to September guides. Differentiated a Meesho pack comparison from coupon instructions. Verified the ten changed articles live. No URL removals or redirects. IndexNow accepted 13 URLs with HTTP 200, which is not confirmation of Google indexing.
- The title similarity check was lexical. No exact duplicates in the title, SEO title, SEO description or body fields. Review free baby sample guides and massage device comparisons individually before any consolidation.

## Follow-up

The current session targets two researched posts daily. Use remaining slots for existing articles. Recheck the September cohort and the edited pages weekly, tracking unknown to discovered, crawled and indexed transitions separately. Compare 3–30 January 2027 against 6 December 2026–2 January 2027 after final data arrives. Check Indian impressions, blog clicks, landing pages and query mix before another title change. No claim of improved rankings or backlinks. No outreach or paid placements.
