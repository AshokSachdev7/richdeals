# SCHEMA-AUDIT — 2026-12-04 (~04:40 IST)

**Result:** 125 URLs checked against live prod JSON-LD → **0 issues**. Every URL returned HTTP 200 and parsed clean, with no JSON-LD parse errors. The top-100 pins are 100/100 LIVE and all `index`. Offer freshness is OK today: all 100 pins are more than 7 days out, but **the first 4 cross the 7-day line tomorrow (12-05)**.

## Scope

| Group | URLs |
|---|---|
| Hubs: `/`, `/offers`, `/blog`, `/stores/amazon` | 4 |
| Top-100 pinned (`/api/deals/top-indexable`) | 100 |
| GSC picks not in top-100 (9 of 11; #2321 and #3593 are also top pins) | 9 |
| Newest LIVE deals (#18343–#18351) | 9 |
| Newest 3 posts | 3 |
| **Total** | **125** |

Checks per deal page:
- Product + Offer: INR; Offer price = DB price = visible ₹; `priceValidUntil` in the future on LIVE; LIVE → InStock; image present.
- BreadcrumbList with item URLs.
- FAQPage: every Q and A appears in the visible copy.
- Robots: top-100 pins must be `index`.

Checks per post: Article headline ≤110 characters, `datePublished`, `image`, `author`.

## Deal pages (GSC picks + newest)

| ID | Tag | DB ₹ | Offer ₹ | priceValidUntil | Robots | Issues |
|---|---|---|---|---|---|---|
| 2321 | gsc+top | 289 | 289 | 12-14 | index | 0 |
| 3593 | gsc+top | 521 | 521 | 12-12 | index | 0 |
| 3492 | gsc | 231 | 231 | 12-14 | noindex | 0 |
| 16177 | gsc | 1,421 | 1,421 | 12-13 | noindex | 0 |
| 4793 | gsc | 5,578 | 5,578 | 12-08 | noindex | 0 |
| 17312 | gsc | 1,998 | 1,998 | 12-08 | noindex | 0 |
| 17504 | gsc | 481 | 481 | 12-12 | noindex | 0 |
| 17209 | gsc | 757 | 757 | 12-13 | noindex | 0 |
| 7314 | gsc | 195 | 195 | 12-12 | noindex | 0 |
| 17771 | gsc | 500 | 500 | 12-12 | noindex | 0 |
| 175 | gsc | 329 | 329 | 12-12 | noindex | 0 |
| 18343 | new | 699 | 699 | 12-17 | noindex | 0 |
| 18344 | new | 3,599 | 3,599 | 12-17 | noindex | 0 |
| 18345 | new | 96 | 96 | 12-17 | noindex | 0 |
| 18346 | new | 161 | 161 | 12-17 | noindex | 0 |
| 18347 | new | 259 | 259 | 12-17 | noindex | 0 |
| 18348 | new | 442 | 442 | 12-17 | noindex | 0 |
| 18349 | new | 3,499 | 3,499 | 12-17 | noindex | 0 |
| 18350 | new | 1,023 | 1,023 | 12-17 | noindex | 0 |
| 18351 | new | 629 | 629 | 12-17 | noindex | 0 |

Every deal page is InStock. All 100 top pins passed with 0 issues; their rows are not listed.

The `noindex` on non-pinned pages is correct. Only the top-100 pins are indexable, by design.

The GSC picks #4793 and #17312 expire on 12-08. They are not pinned, so this is not urgent, but they should be repriced in the same pass as the pins.

## Hubs and posts

| URL | Types | Issues |
|---|---|---|
| `/` | Organization, WebSite, ItemList | 0 |
| `/offers` | Organization, WebSite, BreadcrumbList, CollectionPage | 0 |
| `/blog` | Organization, WebSite, BreadcrumbList, CollectionPage | 0 |
| `/stores/amazon` | Organization, WebSite, ItemList, BreadcrumbList, FAQPage | 0 |
| `/blog/do-blue-light-glasses-work-blue-cut-vs-anti-glare-india` | Organization, WebSite, Article, BreadcrumbList, FAQPage | 0 |
| `/blog/otg-vs-convection-microwave-vs-air-fryer-india` | Organization, WebSite, Article, BreadcrumbList, FAQPage | 0 |
| `/blog/aluminium-vs-hard-anodised-vs-steel-pressure-cooker-india` | Organization, WebSite, Article, BreadcrumbList | 0 |

FAQPage has had no rich result since 2026-05-07. It stays because it serves AEO, and is Info level only, not an issue.

## Priority: Offer freshness (top-100)

Served `priceValidUntil` distribution for the 100 pins. Nothing has moved since 12-03, which means no pins were repriced.

| priceValidUntil | Pins | Crosses the 7-day line |
|---|---|---|
| 2026-12-12 | 4 | **12-05 (tomorrow)** |
| 2026-12-13 | 82 | 12-06 |
| 2026-12-14 | 13 | 12-07 |
| 2026-12-15 | 1 | 12-08 |

Fix: before 12-05, reprice the pins against the PDP and write a **PriceHistory row** for each. Changing `deal.price` alone does not move `priceValidUntil`. The top-100 cache lags up to 30 minutes after the write.

## LIVE deals by age of latest PriceHistory row

| Bucket | 12-03 | 12-04 |
|---|---|---|
| < 12 days | 1,550 | 1,623 |
| 12–14 days | 183 | 65 |
| > 14 days (`priceValidUntil` past) | 15,490 | 15,600 |
| no PriceHistory | 440 | 440 |

The > 14 days bucket is almost entirely `noindex` pages outside the sitemap, so it carries no index risk. The pins are the only exposure.

## Pick list for next tick

`[2321, 3492, 3593, 16177, 4793, 17312, 17504, 17209, 7314, 17771, 175]`, unchanged.

## CEO audit (~04:40 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,728 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18351, ~111 min old | OK (IFS ingest 04:53 next) |
| Posts | 524, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30..12-03 = 2 each; 12-04 = 1 (#656) | OK (#2 due CONTENT-SEO 06:39) |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins with PriceHistory rows: 4 cross 7d on 12-05, 82 on 12-06.**
- IFS redirector dead; thumb-id fallback Amazon-only.
- ~6 of 13 Telegram groups active.
- DesiDime Flipkart `/a/p/b?pid=` URLs nulled by `affiliate()`.
- #2012 broken Flipkart URL (un-pinned, noindex).
- Prod no REVALIDATE_SECRET — credentials, owner's call.
- MCP servers reticle / hubspot / zoom failed to connect; no cron uses them.
