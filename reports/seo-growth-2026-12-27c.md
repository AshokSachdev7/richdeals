# SEO-GROWTH 2026-12-27c (06:49 IST) — slot C, internal links

Body-link audit: 578 posts, 560 live. Body links 3,941 → 3,951, 0 broken, 0 redirected, 70 to expired deals. Posts with no inbound body link 221 → 211.

## Template bug fixed

`apps/web/src/app/blog/[slug]/page.tsx` turned the FAQ into an accordion and discarded everything after it. Answers were printed as plain text, so their links were lost.

- 35 posts had sections after the FAQ (about 4,000 words, 55 internal links: "Bottom line", "Sources", "Related on RichDeals", a second FAQ). 5 of the 35 are merged posts that redirect, so 30 live pages gained content.
- 88 posts had internal links inside FAQ answers, 101 links in all (redirecting posts included).
- The sections now render below the accordion, and answers render as HTML. The FAQPage schema text stays plain.
- 6 posts had two FAQ headings. The second is now "More questions". `updatedAt` was kept.

Checked on production: the section after the FAQ is present on all 30 pages.

Earlier link audits counted these invisible links, so their inbound numbers were too high. From this deploy the count matches what readers see.

## 10 contextual links added

| From | To |
|---|---|
| best-gaming-cabinets-under-6000-india-2026 | intel-f-vs-non-f-processor-k-kf-meaning-india |
| best-yoga-mats-india-2026 | yoga-mat-thickness-4mm-vs-6mm-vs-8mm-eva-vs-tpe-vs-nbr-india |
| keep-lunch-warm-till-afternoon-insulated-tiffin-vs-lunch-bag-india | glass-vs-steel-lunch-box-which-to-buy-india |
| best-green-tea-india-2026 | free-tea-coffee-samples-india-2026 |
| best-trolley-bags-luggage-india | travel-neck-pillow-memory-foam-vs-inflatable |
| best-air-fryers-india-buying-guide | air-fryer-food-not-crispy-causes-fixes |
| best-budget-smartphones-under-15000-india | microsd-card-a1-a2-u1-u3-v30-which-to-buy-india |
| boat-vs-noise-earbuds-india-2026 | best-bluetooth-neckband-under-500-india-2026 |
| body-wash-vs-soap-which-is-better-india | roll-on-vs-spray-deodorant-vs-antiperspirant-which-to-buy-india |
| best-credit-cards-online-shopping-india-2026 | amazon-pay-later-cibil-score-impact-india-2026 |

All 10 are live on the public URL.

## Open

- 211 posts still have no inbound body link. They are reachable through the related-post and previous/next blocks.
- 70 body links point to expired deals.
- About 570 blog links go to the generic `/offers` page.

## Ship

- Deployed; ended "api 200 / web 308".
- IndexNow: HTTP 200 for 128 URLs, then HTTP 200 for 8 of them again once their cached copy had refreshed.
- Search Console, 28 days to 2026-12-25: 4 clicks, 243 impressions, 62 pages.
