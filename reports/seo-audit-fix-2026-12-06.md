# SEO-AUDIT-FIX tick — 2026-12-06 (~06:04 IST)

**Result:** Swept 51 prod pages plus the site-level checks. **0 real defects.** Every flag is by design: noindex on stores with 0 LIVE deals, noindex on deals outside the top-100, and the known 340→300 duplicate title (#340 308-redirects to #300). **No fixes, so no build, no deploy and no IndexNow ping.**

## Page sweep (`apps/api/_seo1206.cjs`, not committed)

| Type | Pages | HTTP 200 | On-page issues | Notes |
|---|---|---|---|---|
| Hub | 12 | 12 | 0 | `/`, `/offers`, `/blog`, `/freebies`, `/coupons`, `/stores`, `/categories`, `/best`, `/about`, `/contact`, `/privacy`, `/compare/front-load-vs-top-load-washing-machine` |
| Store | 8 | 8 | 0 | `/stores/pedigree` and `/stores/cred` are `noindex, follow` because they have 0 LIVE deals. By design. |
| Category | 12 | 12 | 0 | |
| Deal | 12 | 12 | 0 | Top 6 by clicks plus the newest 6. 11 are `noindex, follow` because they are not top-100 pins (includes #18376, #18375). By design. All carry Product, BreadcrumbList and FAQPage. |
| Blog | 7 | 7 | 0 | Newest 7. All carry Article and BreadcrumbList. |
| **Total** | **51** | **51** | **0** | |

Checks per page:
- Title is 20–65 characters and the description is 70–165.
- Canonical is present, there is exactly one h1, and og:image is set.
- The JSON-LD types match the page type.
- Every `/out/` link has `rel="sponsored nofollow"`.
- Every img has alt text.
- No title or description is duplicated across pages.
- No non-deal page is noindex unless the design calls for it.

## Site-level

| Check | Value | Status |
|---|---|---|
| `sitemap.xml` | 681 URLs, 0 duplicates, 507 blog URLs, newest post present. The deals child holds only the top-100. | OK |
| `robots.txt` | 16 UA blocks, Sitemap line present, GPTBot allowed | OK |
| `/llms.txt` / `/llms-full.txt` | 200 (17,133 bytes) / 200 (40,209 bytes) | OK |
| Posts in DB | 525. Long title, bad seoDesc, coverless and empty alt are all 0. One duplicate title pair, 340=300, is benign because #340 308-redirects. | OK |
| Internal links in post bodies | 1,869 unique links, 3,572 references, 0 dead | OK |

## Fixes applied

None. Nothing was changed, so there was nothing to build, deploy or ping.

## CEO audit (~06:04 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,754 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18376, 2,372 min old (~39.5 h). No ingest cron is left. | FLAG |
| Posts | 525, 0 without a cover, 0 without SEO fields | OK |
| Posts per IST day | 12-02 to 12-04 = 2 each. **12-05 = 0 (blog rule broken) and 12-06 = 0 so far.** The CONTENT-SEO cron has expired. | **FLAG** |
| Crons | **3/9.** CronList: AI-OVERVIEW ec2f1a75, SCHEMA-AUDIT 391de3a9, SEO-AUDIT-FIX c0ce7421. TG, INDEXNOW, SITEMON, IFS, desidime and CONTENT-SEO expired at 7 days and were not recreated. | FLAG |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins and write a PriceHistory row for each.** 4 pins are inside 7 days and 82 cross today (12-06). By 12-07, 86 are inside unless repriced.
- **The blog rule broke on 12-05 (0 posts), and 12-06 has 0 so far.**
- **Crons are at 3/9.** Nothing scheduled ingests deals or writes posts.
- The IFS 12-04e tick never shipped. The 38 resolved ASINs are in the session scratchpad (`ifs-asin-res.json`).
- The IFS redirector is dead. The thumb-id fallback only works for Amazon.
- Only about 6 of the 13 Telegram groups are active.
- `affiliate()` turns DesiDime Flipkart `/a/p/b?pid=` URLs into null.
- #2012 has a broken Flipkart URL. It is un-pinned and noindex.
- Prod has no REVALIDATE_SECRET. Adding one touches credentials, so it is the owner's call.
