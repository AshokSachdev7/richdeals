# SCHEMA-AUDIT tick: 2026-12-01 (about 04:40 IST)

**Scope:** 33 URLs: 4 hubs, 17 GSC-pick deal pages, the 9 newest LIVE deals and the 3 newest posts. Each page was checked for:

- **Product/Offer:** Offer price = DB price = visible `₹` copy; INR; `priceValidUntil` present and in the future (not required on EXPIRED); availability; image.
- **BreadcrumbList:** present, with a URL on every item except the last.
- **FAQPage:** every question and answer is visible on the page.
- **Article:** headline of 110 characters or fewer, datePublished, image, author.

Separately, Offer freshness was checked across the whole top-100 index set (`/api/deals/top-indexable`).

**Result:** **0 schema issues. 0 stale Offers in the index set.** All 100 top-100 pins are LIVE, and every one has a `priceValidUntil` more than 7 days out. Last tick's two priority items are closed:

- **#12963 (12-01 expiry):** SEO-AUDIT-FIX 11-30 expired it as unavailable on Amazon and swapped its pin.
- **GSC top four (12-07 expiry):** #2321 and #3492 were repriced on 11-30 (#3492 moved from ₹216 to ₹231) and are now valid until 12-14. #3506 and #4188 were expired as unavailable or out of stock, and their pins were swapped.

## Deal pages

| Deal | Status | Offer = DB | priceValidUntil | Availability | Issue |
|---|---|---|---|---|---|
| #2321 handmade soap kit | LIVE | 289 = 289 | 12-14 | InStock | none (repriced 11-30) |
| #3492 Aadhik gas saver | LIVE | 231 = 231 | 12-14 | InStock | none (repriced 11-30, ₹216 → ₹231) |
| #3506 Amazon Basics phone stand | EXPIRED | 249 = 249 | none (correct for EXPIRED) | Discontinued | none. Out of stock; expired and un-pinned by SEO-AUDIT-FIX 11-30; `noindex`, not in the sitemap |
| #4188 Bluemix mixer + iron | EXPIRED | 1697 = 1697 | none (correct) | Discontinued | none. Unavailable; expired and un-pinned 11-30; `noindex` |
| #3593 TRESemmé 1L | LIVE | 521 = 521 | 12-12 | InStock | none |
| #16177 Philips GC1905 iron | LIVE | 1421 = 1421 | 12-13 | InStock | none |
| #12963 Himalaya pants L-128 | EXPIRED | 1085 = 1085 | none (correct) | Discontinued | none. Unavailable; expired and un-pinned 11-30; `noindex` |
| #4793 Havells air fryer | LIVE | 5578 = 5578 | 12-08 | InStock | none |
| #17312 LG 24" monitor | LIVE | 1998 = 1998 | 12-08 | InStock | none |
| #17504 Boldfit pump | LIVE | 481 = 481 | 12-12 | InStock | none |
| #17209 Solimo casserole | LIVE | 757 = 757 | 12-13 | InStock | none |
| #7314 Parachute lotion | LIVE | 195 = 195 | 12-12 | InStock | none |
| #17771 Beardo combo | LIVE | 500 = 500 | 12-12 | InStock | none |
| #175 Murphy wall light | LIVE | 329 = 329 | 12-12 | InStock | none |
| #4142 Frontech cabinet | EXPIRED | 759 = 759 | none (correct) | Discontinued | none |
| #2440 Toyzone e-bike | EXPIRED | 1999 = 1999 | none (correct) | Discontinued | none |
| #3498 boAt soundbar | EXPIRED | 4299 = 4299 | none (correct) | Discontinued | none |
| #18062–#18070, the 9 newest | LIVE | all equal the DB | 12-14 | InStock | none |

Every deal page carries Product, BreadcrumbList and FAQPage. All FAQ questions and answers are visible on the page.

## Hubs and posts

| URL | Types | Issue |
|---|---|---|
| `/` | Organization, WebSite, ItemList | none |
| `/offers` | Organization, WebSite, BreadcrumbList, CollectionPage | none |
| `/blog` | Organization, WebSite, BreadcrumbList, CollectionPage | none |
| `/stores/amazon` | Organization, WebSite, ItemList, BreadcrumbList, FAQPage | none |
| `/blog/polarized-vs-uv400-sunglasses-which-to-buy-india` | Article, BreadcrumbList, FAQPage, HowTo | Info only: HowTo deprecated since 2023-09, harmless |
| `/blog/soundbar-hdmi-arc-vs-earc-vs-optical-vs-bluetooth-indi…` | Article, BreadcrumbList, FAQPage, HowTo | Info only: HowTo |
| `/blog/body-wash-vs-soap-which-is-better-india` | Article, BreadcrumbList, FAQPage | none |

FAQPage is informational only, because Google retired FAQ rich results on 2026-05-07. The markup stays because it matches the visible copy.

## Priority: Offer freshness

### Top-100 index set (the only set that is indexable)

| Bucket | Count |
|---|---|
| LIVE, `priceValidUntil` more than 7 days out | **100** |
| LIVE, 7 days or fewer | 0 |
| LIVE, date passed or no PriceHistory | 0 |
| Not LIVE | 0 |

**No stale Offer price in the index set.** The 11-30 pin swap put 12 freshly repriced pages in. The earliest dates among the GSC picks are #4793 and #17312 (12-08).

### All LIVE deals (by last price check)

| Bucket | 11-29 | 11-30 | 12-01 |
|---|---|---|---|
| Under 12 days | 1,319 | 1,440 | **1,482** |
| 12–14 days (expires within 2 days) | 200 | 160 | 177 |
| Over 14 days (no date served) | 15,285 | 15,291 | 15,345 |
| Never checked | 448 | 444 | 443 |

1,659 of 17,447 LIVE deals (9.5%) serve a date, up from 9.2%. The rest are `noindex` outside the top-100, so they cost nothing in search.

### Pick list for next tick

Six of the 17 hard-coded picks are now EXPIRED: #3506, #4188, #12963, #4142, #2440 and #3498. Next tick should swap them for six of the 12 new 11-30 pins, so the per-page check keeps covering indexed pages. The top-100 freshness sweep above already covers all of them for the Offer date.

## CEO audit (about 04:40 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.21s, `/offers` 0.09s, `/blog` 0.54s, `/sitemap.xml` 0.06s, `/feed.xml` 0.10s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW | 17,447 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18070, 114 min old (overnight lull); cursor 18070 = DB max | OK |
| Posts | 518, 0 coverless, 0 SEO-less. Posts per day (IST) from 11-24: 2, 2, 0 (11-26, old, already flagged), 2, 2, 2, 2. 12-01 = 1 so far; CONTENT-SEO adds the second at about 06:39 IST | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback covers part of it.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
