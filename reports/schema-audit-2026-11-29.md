# SCHEMA-AUDIT tick: 2026-11-29 (about 04:40 IST)

**URLs checked:** 33. That is 4 hubs (`/`, `/offers`, `/blog`, `/stores/amazon`), 17 tracked deal pages (GSC top pages plus the open watch list), the 9 newest LIVE deals and the 3 newest posts. All were fetched from prod and their JSON-LD was parsed.

**Checks:**
- **Product / Offer:** Offer price = DB price = visible `₹` copy, `priceCurrency` INR, `priceValidUntil` present and in the future (not required for EXPIRED rows), availability InStock / Discontinued, image present.
- **BreadcrumbList:** present, and every item except the last has a URL.
- **FAQPage:** every question and answer appears in the visible copy. This is informational only, because Google retired FAQ rich results on 2026-05-07.
- **Article on posts:** headline (110 characters or fewer), datePublished, image, author.

**Result:** 33 of 33 pages return 200 and every ld+json block parses. **1 issue: #16177 Philips iron has no `priceValidUntil`.** No Offer price differs from the DB or the visible copy, so there are no mismatches. Two items carried from 11-28 are now closed (#3593, #17504).

## Deal pages

| Deal | Status | Offer = DB | priceValidUntil | Availability | Issue |
|---|---|---|---|---|---|
| 2321 handmade soap combo (GSC top) | LIVE | ₹289 = ₹289 | 2026-12-07 | InStock | None |
| 3492 Aadhik gas saver stand (GSC top) | LIVE | ₹216 = ₹216 | 2026-12-07 | InStock | None |
| 3506 Amazon Basics phone stand (GSC top) | LIVE | ₹249 = ₹249 | 2026-12-07 | InStock | None |
| 4188 Bluemix mixer + iron (GSC top) | LIVE | ₹1,697 = ₹1,697 | 2026-12-07 | InStock | None |
| 3593 TRESemmé shampoo 1 L | LIVE | ₹521 = ₹521 | 2026-12-12 | InStock | None. Closed: it was repriced on 11-28 at 07:11 IST (from ₹617 to ₹521) with a PriceHistory row |
| **16177 Philips GC1905 iron** | LIVE | ₹1,197 = ₹1,197 | **missing** | InStock | **Stale Offer: the newest price check was 11-05, 24 days ago** |
| 12963 Himalaya baby pants L 128 | LIVE | ₹1,085 = ₹1,085 | 2026-12-01 | InStock | Drops after 12-01 (newest check was 11-17) |
| 4793 Havells air fryer 5.5 L | LIVE | ₹5,578 = ₹5,578 | 2026-12-08 | InStock | None |
| 17312 LG 24-inch monitor | LIVE | ₹1,998 = ₹1,998 | 2026-12-08 | InStock | None (pricing-error watch carried) |
| 17504 Boldfit foot pump | LIVE | ₹481 = ₹481 | 2026-12-12 | InStock | None. Closed: the 11-28 PriceHistory gap is filled |
| 17209 Solimo casserole set | LIVE | ₹841 = ₹841 | 2026-12-08 | InStock | None |
| 7314 Parachute cocoa lotion | LIVE | ₹195 = ₹195 | 2026-12-12 | InStock | None (repriced on 11-29) |
| 17771 Beardo Godfather combo | LIVE | ₹500 = ₹500 | 2026-12-12 | InStock | None (repriced on 11-29) |
| 175 Murphy LED wall light | LIVE | ₹329 = ₹329 | 2026-12-12 | InStock | None (repriced on 11-29) |
| 4142 Frontech cabinet | EXPIRED | ₹759 = ₹759 | Not set (correct for EXPIRED) | Discontinued | None |
| 2440 Toyzone e-bike | EXPIRED | ₹1,999 = ₹1,999 | Not set (correct for EXPIRED) | Discontinued | None |
| 3498 boAt soundbar | EXPIRED | ₹4,299 = ₹4,299 | Not set (correct for EXPIRED) | Discontinued | None |
| 17851–17859 (9 newest) | LIVE | All equal to the DB | All 2026-12-12 | InStock | None |

The 9 newest are #17851 Snitch EDP, #17852 Byond spray, #17853 Craftvatika strip light, #17854 Floweraura bouquet, #17855 Eveready batteries, #17856 Solimo cushion covers, #17857 Kärcher K2, #17858 Tetmosol and #17859 Symbol thermal.

Every deal page ships Product, Offer, BreadcrumbList and FAQPage. Every FAQ question and answer appears in the visible copy, and every Offer is in INR with an image.

## Hubs and posts

| URL | Types | Issues |
|---|---|---|
| `/` | Organization, WebSite, ItemList | None |
| `/offers` | Organization, WebSite, BreadcrumbList, CollectionPage | None |
| `/blog` | Organization, WebSite, BreadcrumbList, CollectionPage | None |
| `/stores/amazon` | Organization, WebSite, ItemList, BreadcrumbList, FAQPage | None |
| `/blog/cricket-batting-pads-size-guide-india` | Article, BreadcrumbList, FAQPage, HowTo | None |
| `/blog/silent-sweep-vs-ticking-wall-clock-which-to-buy-india` | Article, BreadcrumbList, FAQPage, HowTo | None |
| `/blog/how-to-use-chronograph-watch-pushers-subdials-tachymet…` | Article, BreadcrumbList, FAQPage, HowTo | None |

Every Article has headline, datePublished, image and author, and every FAQ question is visible on the page.

## Priority: Offer freshness

`priceValidUntil` is the newest PriceHistory `postedAt` plus 14 days, and it is left out once that date has passed. Buckets are by the age of the newest price check for each LIVE deal:

| Newest price check | LIVE deals | Serves priceValidUntil? |
|---|---|---|
| Under 12 days | 1,319 | Yes |
| 12–14 days | 200 | Yes, but drops within 2 days |
| Over 14 days | 15,285 | No |
| Never checked | 448 | No |
| **Total** | **17,252** | 1,519 yes (8.8%) / 15,733 no (**91.2%**) |

- **Change since 11-28:** 1,300 deals served `priceValidUntil` on 11-28 (93.0% did not). Today 1,519 do (91.2% do not), an improvement of 219.
- **Priority fix:** re-read **#16177** on the PDP. It is the only tracked page missing `priceValidUntil`.
- **Next:** #12963 before 12-01. The GSC top four (2321 / 3492 / 3506 / 4188) all expire on 12-07, so re-read them before then.
- **The 15,733 deals without a date:** these sit outside the top-100 index set, so they are `noindex`. The top-100 pinned set is the set that matters, and all of its tracked members carry a date except #16177.

## CEO audit (about 04:41 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.22s, `/offers` 0.09s, `/blog` 0.75s, `/sitemap.xml` 0.09s, `/feed.xml` 0.08s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,252 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17859 (99 minutes old) / 17859 | OK, caught up. telegram runs at about 04:44 IST and ingest at about 04:53 IST |
| Posts on 11-29 (IST) | 1 / 514 total / coverless 0 | OK, the next CONTENT-SEO run (about 06:39 IST) brings it to 2 |
| Crons | 9/9 present in CronList | OK |
| Unpushed commits | 0 before this report | OK |

## Still open

| Item | Status |
|---|---|
| #16177: no `priceValidUntil`, newest check 11-05 | Open, priority |
| #12963: drops after 12-01 | Open |
| GSC top four: `priceValidUntil` 12-07 | Re-read before 12-07 |
| 200 deals drop out of `priceValidUntil` within 2 days | Open |
| #3593 TRESemmé | Closed: repriced to ₹521 on 11-28 |
| #17504 PriceHistory gap | Closed |
| Carried from 11-25: LG #17312 pricing-error watch, inflated or null M.R.P.s, no buy box on 6 rows, #12963 copy says 55% while the row says 57%, `/posts` API response is 5.8MB, GSC traffic down about 70% since 10-28 | Carried |
| 11-26 IST had 0 posts (outage gap, history). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
| Owner actions: rotate the DO API token; leave and report the abusive Telegram chat | Owner |
