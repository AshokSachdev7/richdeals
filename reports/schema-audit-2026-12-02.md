# SCHEMA-AUDIT tick: 2026-12-02 (about 04:41 IST)

**Scope:** 131 URLs, up from 33 last tick. Every top-100 pin now gets the full page check, not only the freshness sweep. The set:

- 4 hubs;
- all 100 top-100 pins (`/api/deals/top-indexable`);
- the 17 GSC-pick deal pages (2 of them are also pins);
- the 9 newest LIVE deals;
- the 3 newest posts.

Each page was checked for:

- **Product/Offer:** Offer price = DB price = visible `₹` copy; INR; `priceValidUntil` present and in the future (not required on EXPIRED); availability (InStock on LIVE); image.
- **BreadcrumbList:** present, with a URL on every item except the last.
- **FAQPage:** every question and answer is visible on the page.
- **Article:** headline of 110 characters or fewer, datePublished, image, author.
- **Other:** every ld+json block parses and has an `@type`; HTTP 200; every top-100 pin is `index, follow`.

**Result:** **0 schema issues on 131 URLs. 0 stale Offers in the index set.** All 100 pins are LIVE, `index, follow`, InStock, with Offer = DB = visible price and `priceValidUntil` more than 7 days out (earliest 12-12).

## Deal pages (GSC picks + newest; the other 98 pins are summarised below)

| Deal | Status | Offer = DB | priceValidUntil | Availability | Robots | Issue |
|---|---|---|---|---|---|---|
| #2321 handmade soap kit (pin) | LIVE | 289 = 289 | 12-14 | InStock | index | none |
| #3593 TRESemmé 1L (pin) | LIVE | 521 = 521 | 12-12 | InStock | index | none |
| #3492 Aadhik gas saver | LIVE | 231 = 231 | 12-14 | InStock | noindex | none |
| #16177 Philips GC1905 iron | LIVE | 1421 = 1421 | 12-13 | InStock | noindex | none |
| #17209 Solimo casserole | LIVE | 757 = 757 | 12-13 | InStock | noindex | none |
| #17504 Boldfit pump | LIVE | 481 = 481 | 12-12 | InStock | noindex | none |
| #7314 Parachute lotion | LIVE | 195 = 195 | 12-12 | InStock | noindex | none |
| #17771 Beardo combo | LIVE | 500 = 500 | 12-12 | InStock | noindex | none |
| #175 Murphy wall light | LIVE | 329 = 329 | 12-12 | InStock | noindex | none |
| #4793 Havells air fryer | LIVE | 5578 = 5578 | 12-08 | InStock | noindex | none (not a pin, so not in the freshness gate) |
| #17312 LG 24" monitor | LIVE | 1998 = 1998 | 12-08 | InStock | noindex | none (not a pin) |
| #3506, #4188, #12963, #4142, #2440, #3498 | EXPIRED | all equal the DB | none (correct for EXPIRED) | Discontinued | noindex | none |
| #18242–#18250, the 9 newest | LIVE | all equal the DB | 12-15 | InStock | noindex | none |

Every deal page carries Product, BreadcrumbList and FAQPage. All FAQ questions and answers are visible on the page. Non-pin deal pages are `noindex, follow` by design (top-100 directive).

## Hubs and posts

| URL | Types | Issue |
|---|---|---|
| `/` | Organization, WebSite, ItemList | none |
| `/offers` | Organization, WebSite, BreadcrumbList, CollectionPage | none |
| `/blog` | Organization, WebSite, BreadcrumbList, CollectionPage | none |
| `/stores/amazon` | Organization, WebSite, ItemList, BreadcrumbList, FAQPage | none |
| `/blog/collapsible-wardrobe-vs-plastic-almirah-for-rented-rooms-india` | Article, BreadcrumbList, FAQPage | none |
| `/blog/moka-pot-vs-capsule-vs-espresso-machine-india` | Article, BreadcrumbList, FAQPage, HowTo | Info only: HowTo deprecated since 2023-09, harmless |
| `/blog/polarized-vs-uv400-sunglasses-which-to-buy-india` | Article, BreadcrumbList, FAQPage, HowTo | Info only: HowTo |

FAQPage is informational only, because Google retired FAQ rich results on 2026-05-07. The markup stays because it matches the visible copy.

## Priority: Offer freshness

### Top-100 index set (the only set that is indexable)

| Bucket | Count |
|---|---|
| LIVE, `priceValidUntil` more than 7 days out | **100** |
| LIVE, 7 days or fewer | 0 |
| LIVE, date passed or no PriceHistory | 0 |
| Not LIVE | 0 |

Served `priceValidUntil` across the 100 pins:

| Date | Pins |
|---|---|
| 12-12 | 4 |
| 12-13 | **82** |
| 12-14 | 13 |
| 12-15 | 1 |

**Watch:** 82 pins share 12-13, so they all cross the 7-day line on 12-06. A top-100 reprice (with PriceHistory rows) before 12-06 keeps the index set green; without it, SCHEMA-AUDIT 12-06 reports 86 pins at 7 days or fewer, and on 12-13 they stop serving a date.

### All LIVE deals (by last price check)

| Bucket | 11-30 | 12-01 | 12-02 |
|---|---|---|---|
| Under 12 days | 1,440 | 1,482 | **1,578** |
| 12–14 days (expires within 2 days) | 160 | 177 | 219 |
| Over 14 days (no date served) | 15,291 | 15,345 | 15,390 |
| Never checked | 444 | 443 | 440 |

1,797 of 17,627 LIVE deals (10.2%) serve a date, up from 9.5%. The rest are `noindex` outside the top-100, so they cost nothing in search.

### Pick list for next tick

The full top-100 is now checked every tick, so the hard-coded GSC list only adds the 15 non-pin pages. Six of them are EXPIRED (#3506, #4188, #12963, #4142, #2440, #3498) and can be dropped from the list.

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,627 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18250 (11 min old); cursor 18250, caught up | OK |
| Posts | 520, 0 coverless, 0 SEO-less. 12-01 IST = 2. 12-02 IST = 1 at 04:41 IST; CONTENT-SEO fires next at about 06:39 IST | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector was dead in 12-01k, 12-01l, 12-02a and 12-02b. The thumb-id fallback finds Amazon products only, so Flipkart cards are lost.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- Tooling: the `reticle` MCP server failed to connect this session. It is not used by any cron.
