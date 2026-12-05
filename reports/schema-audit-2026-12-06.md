# SCHEMA-AUDIT tick — 2026-12-06 (~04:40 IST)

**Result:** I validated the JSON-LD on 125 URLs. Every one returned HTTP 200 and **none had an issue**.

On deal pages, the Offer price matched the DB price and the visible ₹ every time. All were INR and InStock, with `priceValidUntil` in the future on every LIVE row.

On the top-100 pins, 100/100 are LIVE, but only **96/100 are more than 7 days out**. The earliest `priceValidUntil` is 12-12. **The freshness cliff is here:** the 4 pins valid to 12-12 are now inside 7 days, and the 82 valid to 12-13 cross later today (12-06). No pin has been repriced since 12-04, so the distribution is unchanged from 12-05.

## Scope

| Set | URLs |
|---|---|
| Hubs (`/`, `/offers`, `/blog`, `/stores/amazon`) | 4 |
| Top-100 pinned (`/api/deals/top-indexable`) | 100 |
| GSC picks not in the top-100 | 9 |
| Newest LIVE deals | 9 |
| Newest posts | 3 |
| **Total** | **125** (0 with issues) |

## Deal pages (GSC picks + newest)

Every row in this table is LIVE, INR and InStock, and every Offer ₹ equals the DB ₹. The Issues column was 0 on all of them, so it is left out. Robots is `noindex, follow` unless marked `index`.

| ID | Tag | DB ₹ | Offer ₹ | priceValidUntil | Robots |
|---|---|---|---|---|---|
| 2321 | gsc+top | 289 | 289 | 12-14 | index |
| 3492 | gsc | 231 | 231 | 12-14 | noindex |
| 3593 | gsc+top | 521 | 521 | **12-12** | index |
| 16177 | gsc | 1,421 | 1,421 | 12-13 | noindex |
| 4793 | gsc | 5,578 | 5,578 | **12-08** | noindex |
| 17312 | gsc | 1,998 | 1,998 | **12-08** | noindex |
| 17504 | gsc | 481 | 481 | 12-12 | noindex |
| 17209 | gsc | 757 | 757 | 12-13 | noindex |
| 7314 | gsc | 195 | 195 | 12-12 | noindex |
| 17771 | gsc | 500 | 500 | 12-12 | noindex |
| 175 | gsc | 329 | 329 | 12-12 | noindex |
| 18376 | new | 886 | 886 | 12-18 | noindex |
| 18375 | new | 227 | 227 | 12-18 | noindex |
| 18374 | new | 266 | 266 | 12-18 | noindex |
| 18373 | new | 1,099 | 1,099 | 12-18 | noindex |
| 18372 | new | 1,224 | 1,224 | 12-18 | noindex |
| 18371 | new | 100 | 100 | 12-18 | noindex |
| 18370 | new | 1,986 | 1,986 | 12-18 | noindex |
| 18369 | new | 299 | 299 | 12-18 | noindex |
| 18368 | new | 899 | 899 | 12-18 | noindex |

The newest 9 are the same rows as 12-05. Nothing has been ingested since #18376 (12-04 14:33 IST).

Each deal page carries 3 blocks: Product+Offer, BreadcrumbList and FAQPage. On every page the FAQPage matches the visible FAQ copy.

FAQPage is reported at Info level only, because Google retired FAQ rich results on 2026-05-07. The project rule still requires the visible copy to match the schema, and it does.

GSC picks 4793 and 17312 expire on 12-08. Both are noindex, so this does not touch the indexed set. Pin #3593 (gsc+top, index) is one of the 4 pins already inside 7 days.

## Hubs and posts

Every URL in this table is `index, follow` and has 0 issues.

| URL | Types | Notes |
|---|---|---|
| `/` | Organization, WebSite, ItemList | |
| `/offers` | Organization, WebSite, BreadcrumbList, CollectionPage | |
| `/blog` | Organization, WebSite, BreadcrumbList, CollectionPage | |
| `/stores/amazon` | Organization, WebSite, ItemList, BreadcrumbList, FAQPage | |
| `/blog/bike-engine-oil-grade-15w-50-vs-10w-30-which-to-use-india` | Organization, WebSite, Article, BreadcrumbList, FAQPage, HowTo | Info: HowTo rich results were removed in Sep 2023. The block does no harm. |
| `/blog/do-blue-light-glasses-work-blue-cut-vs-anti-glare-india` | Organization, WebSite, Article, BreadcrumbList, FAQPage | |
| `/blog/otg-vs-convection-microwave-vs-air-fryer-india` | Organization, WebSite, Article, BreadcrumbList, FAQPage | |

The Article checks passed on all 3 posts: headline ≤110 characters, datePublished present, image present, author present. These are the same 3 posts as 12-05, because nothing has been published since 12-04.

## Top-100 Offer freshness

| priceValidUntil | Pins | Falls inside 7 days on |
|---|---|---|
| 12-12 | 4 | **12-05 (already inside)** |
| 12-13 | 82 | **12-06 (today)** |
| 12-14 | 13 | 12-07 |
| 12-15 | 1 | 12-08 |

At run time: 100/100 LIVE, 96/100 more than 7 days out, earliest 2026-12-12. By the 12-07 tick, 86 pins will be inside 7 days unless they are repriced.

## PriceHistory buckets (all deals)

| Bucket | 12-05 | 12-06 |
|---|---|---|
| < 12 days | 1,655 | 1,541 |
| 12–14 days | 0 | 114 |
| > 14 days | 15,660 | 15,660 |
| No row | 439 | 439 |

114 deals moved from < 12 days into the 12–14 day bucket. They pass 14 days within 2 days, and their `priceValidUntil` lapses then.

## Pick list

1. **Reprice the top-100 pins and write a PriceHistory row for each, today.** 4 are inside 7 days now and 82 cross today. A reprice without a PriceHistory row does not move `priceValidUntil`.
2. Optional: drop the HowTo block from the template that the bike-engine-oil post uses. HowTo earns no rich result, but the block does no harm.

## CEO audit (~04:41 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,754 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18376, 2,288 min old (~38 h). No ingest cron is left. | FLAG |
| Posts | 525, 0 without a cover, 0 without SEO fields | OK |
| Posts per IST day | 12-02 to 12-04 = 2 each. **12-05 = 0 (blog rule broken) and 12-06 = 0 so far.** The CONTENT-SEO cron has expired. | **FLAG** |
| Crons | **3/9.** CronList: AI-OVERVIEW ec2f1a75, SCHEMA-AUDIT 391de3a9, SEO-AUDIT-FIX c0ce7421. Expired at 7 days and not recreated: TG, INDEXNOW, SITEMON, IFS, desidime, CONTENT-SEO | FLAG |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins and write PriceHistory rows.** 4 pins are inside 7 days and 82 cross today.
- **The blog rule broke on 12-05 (0 posts), and 12-06 has 0 so far.** The rule is never 0 posts in a day.
- **Crons are at 3/9.** Nothing scheduled ingests deals or writes posts. The owner can say "restore all crons" to bring back all 6.
- The IFS 12-04e tick never shipped. The 38 resolved ASINs are in the session scratchpad (`ifs-asin-res.json`).
- The IFS redirector is dead. The thumb-id fallback only works for Amazon.
- Only about 6 of the 13 Telegram groups are active.
- `affiliate()` turns DesiDime Flipkart `/a/p/b?pid=` URLs into null.
- #2012 has a broken Flipkart URL. It is un-pinned and noindex.
- Prod has no REVALIDATE_SECRET. Adding one touches credentials, so it is the owner's call.
