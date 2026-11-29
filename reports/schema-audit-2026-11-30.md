# SCHEMA-AUDIT tick: 2026-11-30 (about 04:40 IST)

**URLs checked:** 33 in total: 4 hubs, 17 tracked deals (GSC top pages plus earlier flags), the 9 newest LIVE deals and the 3 newest posts. All returned HTTP 200.

**Checks per page:**
- JSON-LD parses.
- **Product / Offer:** price equals the DB price and the visible ₹ copy; currency is INR; `priceValidUntil` is present and in the future (not required on EXPIRED rows); availability is InStock or Discontinued; there is an image.
- **BreadcrumbList:** every item except the last has a URL.
- **FAQPage:** every question and answer is visible on the page.
- **Article (posts):** has headline (110 characters or fewer), datePublished, image and author.

**Result:** **0 schema issues.** No Offer price differs from the DB, and none differs from the visible copy. Two items need a reprice soon (see Priority): #12963 loses its `priceValidUntil` tomorrow (12-01), and the GSC top four lose theirs on 12-07.

## Deal pages

| Deal | Status | Offer = DB | priceValidUntil | Availability | Issue |
|---|---|---|---|---|---|
| #2321 handmade soap kit | LIVE | 289 = 289 | 12-07 | InStock | Within 7 days (last price check 11-23) |
| #3492 Aadhik gas saver | LIVE | 216 = 216 | 12-07 | InStock | Within 7 days (last price check 11-23) |
| #3506 Amazon Basics phone stand | LIVE | 249 = 249 | 12-07 | InStock | Within 7 days (last price check 11-23) |
| #4188 Bluemix mixer + iron | LIVE | 1697 = 1697 | 12-07 | InStock | Within 7 days (last price check 11-23) |
| #3593 TRESemmé 1L | LIVE | 521 = 521 | 12-12 | InStock | none |
| #16177 Philips GC1905 iron | LIVE | 1421 = 1421 | 12-13 | InStock | **Fixed.** It had no date on 11-29; the 11-29 reprice added one |
| #12963 Himalaya pants L-128 | LIVE | 1085 = 1085 | **12-01** | InStock | **Expires tomorrow** (last price check 11-17) |
| #4793 Havells air fryer | LIVE | 5578 = 5578 | 12-08 | InStock | none |
| #17312 LG 24" monitor | LIVE | 1998 = 1998 | 12-08 | InStock | none |
| #17504 Boldfit pump | LIVE | 481 = 481 | 12-12 | InStock | none |
| #17209 Solimo casserole | LIVE | 757 = 757 | 12-13 | InStock | none |
| #7314 Parachute lotion | LIVE | 195 = 195 | 12-12 | InStock | none |
| #17771 Beardo combo | LIVE | 500 = 500 | 12-12 | InStock | none |
| #175 Murphy wall light | LIVE | 329 = 329 | 12-12 | InStock | none |
| #4142 Frontech cabinet | EXPIRED | 759 = 759 | none (correct for EXPIRED) | Discontinued | none |
| #2440 Toyzone e-bike | EXPIRED | 1999 = 1999 | none (correct for EXPIRED) | Discontinued | none |
| #3498 boAt soundbar | EXPIRED | 4299 = 4299 | none (correct for EXPIRED) | Discontinued | none |
| #17947–#17955, the 9 newest | LIVE | all equal the DB | 12-13 | InStock | none |

Every deal page carries Product, BreadcrumbList and FAQPage. All FAQ questions and answers are visible on the page.

## Hubs and posts

| URL | Types | Issue |
|---|---|---|
| `/` | Organization, WebSite, ItemList | none |
| `/offers` | Organization, WebSite, BreadcrumbList, CollectionPage | none |
| `/blog` | Organization, WebSite, BreadcrumbList, CollectionPage | none |
| `/stores/amazon` | Organization, WebSite, ItemList, BreadcrumbList, FAQPage | none |
| `/blog/body-wash-vs-soap-which-is-better-india` | Article, BreadcrumbList, FAQPage | none |
| `/blog/skipping-rope-length-by-height-…` | Article, BreadcrumbList, FAQPage | none |
| `/blog/cricket-batting-pads-size-guide-india` | Article, BreadcrumbList, FAQPage, HowTo | Info only: HowTo has been deprecated since 2023-09; it is harmless |

FAQPage is informational only, because Google retired FAQ rich results on 2026-05-07. The markup stays because it matches the visible copy.

## Priority: Offer freshness

`priceValidUntil` is the newest PriceHistory date plus 14 days. Once that date has passed, the Offer drops it.

| Bucket (LIVE, by last price check) | Count on 11-29 | Count on 11-30 |
|---|---|---|
| Under 12 days | 1,319 | **1,440** |
| 12–14 days (expires within 2 days) | 200 | 160 |
| Over 14 days (no date served) | 15,285 | 15,291 |
| Never checked | 448 | 444 |

1,600 of 17,335 LIVE deals (9.2%) serve a date. Deals outside the top-100 pinned set are `noindex`, so the 90.8% without a date costs nothing in search. The date only matters for the index set.

**What to do:**
1. **#12963:** reprice it on the PDP and write a PriceHistory row before 12-01. Otherwise the GSC page loses its Offer date tomorrow.
2. **GSC top four (#2321, #3492, #3506, #4188):** reprice them by 12-06. They were last checked on 11-23.

## CEO audit (about 04:40 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.11s, `/blog` 0.66s, `/sitemap.xml` 0.09s, `/feed.xml` 0.12s, `/api/deals` 0.13s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,335 / 470 / 0 / 0 / 0 | OK |
| Newest deal | #17955 (105 min old) | OK. Overnight lull |
| Posts | 516 total, 0 coverless, 0 SEO-less, 1 on 11-30 (IST) | OK. The 06:39 CONTENT-SEO tick covers the second post |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots (due 11-30). #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead | Carried |
