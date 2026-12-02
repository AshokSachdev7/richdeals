# SCHEMA-AUDIT daily tick: 2026-12-03 (about 04:40 IST)

## Scope

`apps/api/_schema1203.cjs` (copy of `_schema1202.cjs`; the 6 EXPIRED GSC picks 3506, 4188, 12963, 4142, 2440, 3498 dropped as recommended on 12-02). It fetches the live prod HTML and parses every `application/ld+json` block, checking:

- Product/Offer: Offer price equals the DB price equals the visible ₹, INR, `priceValidUntil` in the future on LIVE deals, availability, image.
- BreadcrumbList.
- FAQPage visible-copy match.
- Article: headline of 110 characters or fewer, datePublished, image, author.

URL set:

| Group | URLs |
|---|---|
| Hubs: `/`, `/offers`, `/blog`, `/stores/amazon` | 4 |
| GSC picks (11 ids, 2 overlap with top-100) | 11 |
| Top-100 pinned (`/api/deals/top-indexable`) | 100 |
| Newest 9 LIVE (#18278 to #18286) | 9 |
| Newest 3 posts | 3 |
| **Unique total** | **125** |

## Result

**125 URLs, 0 issues. All 200.** Every deal page has Product + BreadcrumbList + FAQPage, with the Offer price equal to the DB price, INR, and InStock. The top-100 are all LIVE and `index, follow`; every other deal page is `noindex, follow` by design. The 7 deals pushed today (#18280 to #18286) all serve `priceValidUntil` 2026-12-16 (+14d).

## Deal pages (GSC picks + newest)

| ID | Tag | DB ₹ | Offer ₹ | priceValidUntil | Robots | Issues |
|---|---|---|---|---|---|---|
| 2321 | gsc+top | 289 | 289 | 12-14 | index | 0 |
| 3492 | gsc | 231 | 231 | 12-14 | noindex | 0 |
| 3593 | gsc+top | 521 | 521 | 12-12 | index | 0 |
| 16177 | gsc | 1,421 | 1,421 | 12-13 | noindex | 0 |
| 4793 | gsc | 5,578 | 5,578 | 12-08 | noindex | 0 |
| 17312 | gsc | 1,998 | 1,998 | 12-08 | noindex | 0 |
| 17504 | gsc | 481 | 481 | 12-12 | noindex | 0 |
| 17209 | gsc | 757 | 757 | 12-13 | noindex | 0 |
| 7314 | gsc | 195 | 195 | 12-12 | noindex | 0 |
| 17771 | gsc | 500 | 500 | 12-12 | noindex | 0 |
| 175 | gsc | 329 | 329 | 12-12 | noindex | 0 |
| 18278 | new | 599 | 599 | 12-16 | noindex | 0 |
| 18279 | new | 2,990 | 2,990 | 12-16 | noindex | 0 |
| 18280 | new | 688 | 688 | 12-16 | noindex | 0 |
| 18281 | new | 220 | 220 | 12-16 | noindex | 0 |
| 18282 | new | 2,999 | 2,999 | 12-16 | noindex | 0 |
| 18283 | new | 1,147 | 1,147 | 12-16 | noindex | 0 |
| 18284 | new | 285 | 285 | 12-16 | noindex | 0 |
| 18285 | new | 249 | 249 | 12-16 | noindex | 0 |
| 18286 | new | 300 | 300 | 12-16 | noindex | 0 |

## Hubs and posts

| URL | Types | Issues |
|---|---|---|
| `/` | Organization, WebSite, ItemList | 0 |
| `/offers` | Organization, WebSite, BreadcrumbList, CollectionPage | 0 |
| `/blog` | Organization, WebSite, BreadcrumbList, CollectionPage | 0 |
| `/stores/amazon` | Organization, WebSite, ItemList, BreadcrumbList, FAQPage | 0 |
| `/blog/how-to-choose-replacement-laptop-charger-voltage-watt-pin-india` | Organization, WebSite, Article, BreadcrumbList, FAQPage | 0 |
| `/blog/collapsible-wardrobe-vs-plastic-almirah-for-rented-rooms-india` | Organization, WebSite, Article, BreadcrumbList, FAQPage | 0 |
| `/blog/moka-pot-vs-capsule-vs-espresso-machine-india` | Organization, WebSite, Article, BreadcrumbList, FAQPage, HowTo | 0 |

FAQPage (no rich result since 2026-05-07) and HowTo (deprecated 2023-09) are Info level only; they are valid markup with matching visible copy.

## Priority: Offer freshness

Top-100: 100/100 LIVE, 100/100 more than 7 days out today. Minimum served `priceValidUntil` = 2026-12-12.

Served `priceValidUntil` on the top-100 (unchanged from 12-02, no pin was repriced in between):

| Date | Pins | Crosses the 7-day line on |
|---|---|---|
| 2026-12-12 | 4 | **12-05** |
| 2026-12-13 | 82 | **12-06** |
| 2026-12-14 | 13 | 12-07 |
| 2026-12-15 | 1 | 12-08 |

**Deadline moves up a day: 4 pins drop to 7 days or less on 12-05, 82 more on 12-06.** Reprice through a PriceHistory row (a script that only updates `deal.price` does not move `priceValidUntil`), then allow up to 30 min for the top-100 cache.

All-LIVE buckets by age of the latest PriceHistory row (served `priceValidUntil` = that row + 14d):

| Bucket | 11-30 | 12-01 | 12-02 | 12-03 |
|---|---|---|---|---|
| lt12 (more than 2 days of validity left) | see 12-02 report | see 12-02 report | 1,578 | 1,550 |
| 12-14 | | | 219 | 183 |
| gt14 (served date already in the past) | | | 15,390 | 15,490 |
| none | | | 440 | 440 |

gt14 grew by 100 overnight. These rows are all outside the top-100 and therefore `noindex`, so Google never asks for their Offer; it is not a rich-result risk. The 440 "none" rows are legacy rows with no PriceHistory; they render without `priceValidUntil`.

## Pick list for next tick

`[2321,3492,3593,16177,4793,17312,17504,17209,7314,17771,175]`. All 11 are LIVE. Keep it.

## CEO audit (about 04:40 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.16s, `/offers` 0.10s, `/blog` 0.59s, `/sitemap.xml` 0.06s, `/feed.xml` 0.08s, `/api/deals` 0.12s, all 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,663 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18286, 4 min old (desidime 12-03b). The broadcast cursor was 18283 at 04:36; the external cron picks the batch up next run | OK |
| Posts | 521, 0 coverless, 0 seo-less. 11-30 = 2, 12-01 = 2, 12-02 = 2, 12-03 IST = 0 so far (the CONTENT-SEO slot is about 06:39 IST) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins with PriceHistory rows by 12-05: 4 pins first, then 82 by 12-06.**
- IFS deal-ingest 12-03a is still owed.
- IFS redirector flapping. The thumb-id fallback finds Amazon only.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`.
- #2012: broken Flipkart URL (un-pinned, noindex).
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- Tooling: the `reticle`, hubspot and zoom MCP servers failed to connect. None is used by any cron.
