# SEO-AUDIT-FIX daily — 2026-12-04 (~06:05 IST)

**Result:** 51 pages across every page type, **0 defects**. No code change, so no build, no deploy and no IndexNow ping (nothing changed).

## Page sweep (prod, `apps/api/_seo1204.cjs`)

| Type | Pages | Defects |
|---|---|---|
| Hubs | 12 | 0 |
| Stores | 8 | 0 |
| Categories | 12 | 0 |
| Deal pages | 12 | 0 |
| Blog posts | 7 | 0 |

The script flagged 2 stores as noindex: `/stores/pedigree` and `/stores/cred`. Both have **0 LIVE deals** (checked via the API), so `noindex, follow` is correct by design and these are not defects.

All 11 sampled deal pages are `noindex, follow` and outside the top-100, which is correct by design.

## Site-level

| Check | Value | Status |
|---|---|---|
| sitemap.xml | 679 URLs, 0 duplicates, 506 blog, newest post present | OK |
| Deals sitemap vs `/api/deals/top-indexable` | 100 slugs vs 100 locs: 100/100 match, 0 extra | OK |
| robots.txt | 16 UA blocks, Sitemap line present, GPTBot allowed | OK |
| `/llms.txt` | 200 (17,218 B) | OK |
| `/llms-full.txt` | 200 (40,162 B) | OK |
| Posts DB sweep (524) | 0 long seoTitle, 0 bad seoDesc, 0 coverless, 0 empty alt, 0 bad heading | OK |
| Duplicate title | #340 = #300 | OK (#340 308-redirects to #300) |
| Post internal links | 1,866 unique, 3,568 refs, 0 dead | OK |

## Fixes applied

None needed.

## CEO audit (~06:03 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,741 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18363, ~55 min old | OK |
| Posts | 524, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30..12-03 = 2 each; 12-04 = 1 (#656) | OK (#2 is due from CONTENT-SEO at 06:39) |
| CronList | 9/9 match the roster | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins and write PriceHistory rows. 4 pins cross 7 days on 12-05, 82 on 12-06.**
- IFS redirector is dead; the thumb-id fallback only covers Amazon.
- Only ~6 of 13 Telegram groups are active.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`.
- #2012 has a broken Flipkart URL (un-pinned, noindex).
- Prod has no REVALIDATE_SECRET. This is a credentials change, so it is the owner's call.
