# SEO-AUDIT-FIX daily tick: 2026-12-01 (about 06:06 IST)

**Result:** **0 template defects, 1 data fix.** The full-site audit is clean across all page types. All 100 top-100 pins are LIVE, indexable and in the sitemap. One pin, **#3366 CELLO H2O 1 L bottle**, was the only one in the index set whose last price check was more than 5 days old (11-24). Its `priceValidUntil` of 12-08 was right at the 7-day line. The Amazon page shows it in stock at **₹249, not ₹223**, so it was repriced with a PriceHistory row (Offer valid until 12-15) and its description copy was corrected. IndexNow returned **200**. No code changed, so there was no build or deploy.

## Page audit (prod, 51 pages)

| Surface | Checked | Result |
|---|---|---|
| Hubs | 12 | Title/description length, canonical, single H1, og:image, JSON-LD all OK |
| Stores | 8 | OK. `/stores/pedigree` and `/stores/cred` serve `noindex, follow` because they have 0 LIVE deals (by design) |
| Categories | 12 | OK |
| Deal pages | 6 top-click + 6 newest | Product + BreadcrumbList + FAQPage on all. `/out` links carry `sponsored nofollow`. 11 are `noindex` because they are outside the top-100 (by design) |
| Posts | 7 newest | Article + BreadcrumbList, alt text present, canonical OK |
| Sitemap | Index + 3 children | 673 URLs (73 pages, 100 deals, 500 blog), 0 duplicates, newest post included |
| `robots.txt` | 16 UA blocks | Sitemap line present, AI crawlers allowed |
| `llms.txt` / `llms-full.txt` | 2 | 200, 17,438 B / 40,162 B |
| All posts (DB sweep) | 518 | 0 coverless, 0 bad seoTitle or seoDesc length, 0 empty alt. The seoTitle shared by #340 and #300 is not a defect: #340 308-redirects to #300 |
| Post internal links | 1,833 unique / 3,519 references | 0 dead |

## Top-100 index set

| Check | Result |
|---|---|
| Pins in `gsc-proven.ts` | 100 / 100 LIVE with price and image |
| In prod `/api/deals/top-indexable` | 100 / 100 |
| In the deals sitemap child | 100 / 100 |
| Page check (200, no `noindex`, self-canonical, Offer = DB price, `priceValidUntil` more than 7 days out) | 99 / 100. Before the fix, #3366's `priceValidUntil` was 12-08 |
| Last price check more than 5 days ago | 1 (#3366) |

## Fix

| Deal | Before | Amazon page (logged-in tab) | After |
|---|---|---|---|
| #3366 CELLO H2O 1 L (`B07F5SL8HR`) | ₹223 / MRP ₹535 / 58% off, last checked 11-24 | ₹249, MRP ₹535, "In stock", add-to-cart present | ₹249 / ₹535 / **53%** off. PriceHistory row written, so the Offer is valid until 12-15. Description changed from "₹312 below… 58% cut" to "₹286 below… 53% cut". Title had no ₹ figure |

The prod page picks this up within the 30-minute ISR window. Prod has no REVALIDATE_SECRET, so there is no manual revalidate.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs cello-h2o-stainless-steel-water-b07f5sl8hr`: **HTTP 200 for 4 URLs** (the slug plus 3 hub and sitemap URLs) |
| Sitemap | No change (same 100 pins) |
| `llms.txt` | `force-dynamic`, so it is current on every request |

## CEO audit (about 06:06 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.26s, `/offers` 0.11s, `/blog` 0.52s, `/sitemap.xml` 0.05s, `/feed.xml` 0.09s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / PENDING_REVIEW | 17,447 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18070 (overnight lull); cursor 18070 = DB max | OK |
| Posts | 518, 0 coverless, 0 SEO-less. Posts per day (IST) from 11-24: 2, 2, 0 (11-26, old, already flagged), 2, 2, 2, 2. 12-01 = 1 so far; CONTENT-SEO adds the second at about 06:39 IST | OK |
| Crons | 9 / 9 (SITEMON 12-01f) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback covers part of it.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
