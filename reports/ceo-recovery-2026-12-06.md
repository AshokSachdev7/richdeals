# CEO recovery 2026-12-06 (~14:30 to 15:00 IST)

This run picks up the three FLAGs from the 12-06 schema-audit and seo-audit-fix reports.

## 1. Crons: 3/9 → 9/9

I recreated the 6 expired jobs from `.claude/cron-schedules.md`:

| Job | Cron | ID |
|---|---|---|
| telegram-deal-monitor | `37 * * * *` | ae387ee8 |
| deal-ingest IFS | `23 */2 * * *` | 312a44f6 |
| desidime-ingest | `13 */2 * * *` | da7afbf1 |
| CONTENT-SEO | `9 */6 * * *` | 1d38f3ab |
| INDEXNOW | `53 */6 * * *` | 9cdfd4a2 |
| SITEMON + CEO audit | `47 * * * *` | bf5bd52f |

These 3 were already running: AI-OVERVIEW ec2f1a75, SCHEMA-AUDIT 391de3a9, SEO-AUDIT-FIX c0ce7421.

## 2. Blog: 12-06 went from 0 to 3 posts

12-05 had 0 posts, so the blog rule broke that day. It cannot be backfilled honestly.

| Slug | seoTitle | seoDesc |
|---|---|---|
| secret-santa-gifts-under-500-india-2026 | 52 | 153 |
| fairy-lights-battery-vs-usb-vs-plug-in-which-to-buy-india | 53 | 156 |
| moisture-absorber-calcium-chloride-vs-silica-gel-vs-charcoal-india | 60 | 154 |

- All 3 have covers and link to live deals and `/offers`.
- All 3 went out through `insert-blog-mdmeta.mjs`, and IndexNow returned 200.
- All 3 return 200 on prod.

## 3. Top-100 priceValidUntil: 57/100 → 98/100

95 pins were 7 or more days old, and 43 of them were already past the 14-day limit (no pvu). I re-read every price:

- **Amazon:** 81 pins, mobile-UA `/gp/aw/d/`. The swings and the rows with no add-to-cart button were re-checked in the logged-in Playwright tab with `#corePriceDisplay`.
- **Flipkart:** 7 pins. curl read the ld+json, then all 7 were re-confirmed in the tab.
- **Myntra:** 7 pins, ld+json.
- **Shopsy:** 1 pin, `finalPrice`.

Every row that was verified got a PriceHistory row (89 rows written).

| Outcome | Count |
|---|---|
| Same price (±₹1), PriceHistory row only | 34 |
| Repriced, with ₹, % and per-unit text in title/description/howTo rewritten to match | 55 |
| EXPIRED: Amazon pin with no buybox and more than 14 days stale (6426, 6407, 6419, 15543) | 4 |
| EXPIRED: Myntra sold out / notfound (15631, 15635, 15300, 15664) | 4 |
| Held: no buybox but pvu still valid about 6 more days (2503, 3631, 4108) | 3 |
| Held: ASIN now shows a different product, i3-8100 instead of our i3-7100 (3951) | 1 |
| Left stale: clickCount fillers (15917 swing ₹437→₹935, 15910 no ATC) | 2 |

Fixes made along the way:

- On #15716, the mobile `a-text-price` gave ₹268, which is the per-100g rate. The real MRP is ₹599, and the row now shows 78% off.
- On #2108, the per-100ml figure was wrong before this run. It is now ₹40.
- On #15906, the per-pillow figure is now ₹146.
- On 25 rows, the visible "N% off" text did not match the stored discountPct before this run. All 25 are rewritten to the new figure.

Prod check: #6405 serves Offer price 915 with priceValidUntil 2026-12-20 and InStock.

IndexNow: **HTTP 200 for 100 URLs** (97 deal slugs plus the sitemap and hub pages).

## CEO audit

| Check | Status |
|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 |
| Crons | 9/9 |
| Posts 12-06 IST | 3 |
| Top-100 with pvu | 98/100 |

## Still open

- **Re-pin the top-100 from a 90-day GSC pull, due about 12-27.** Each expiry pulls in a clickCount filler that is just as stale. A re-pin fixes this; chasing fillers does not.
- Held pins 2503, 3631 and 4108 go stale about 12-12. Recheck the buybox before then.
- #3951's ASIN now shows a different product. Fix the listing or expire it before about 12-12.
- The 34 "same price" pins did not get their copy checked for % drift. The 25 copy-held rows suggest the rot is widespread.
- Carried: IFS 12-04e never shipped, only about 6 of the 13 TG groups are active, `affiliate()` turns DesiDime Flipkart `/a/p/b?pid=` URLs into null, and prod has no REVALIDATE_SECRET (owner's call).
