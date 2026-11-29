# SEO-AUDIT-FIX daily tick: 2026-11-29 (about 05:58–06:20 IST)

**Result:** the audit covered 51 pages across every page type and found 0 on-page defects. It did find one schema defect in the top-100 index set: only **7 of 100** deal pages had `priceValidUntil`, because 93 rows had a last price check older than 14 days. All 93 were re-read on the PDP and fixed in the prod DB. Now **89 of 100** carry `priceValidUntil`. Of the other 11, 10 are a cache transition that clears itself (see below) and 1 is #2012, which is flagged. IndexNow returned **HTTP 200 for 96 URLs**. There was no code change, so there was no build or deploy: deal pages are `force-dynamic`, so the DB fix is already live.

## Page audit (qiaomu-seo)

| Surface | Checked | Result |
|---|---|---|
| Home, hubs (`/offers`, `/freebies`, `/coupons`, `/blog`, stores, categories) | title, meta description, canonical, h1, robots, JSON-LD | OK |
| Deal pages (sample plus all of the top 100) | Product/Offer + BreadcrumbList + FAQPage, visible FAQ, canonical, index/noindex rule | 93 had a stale `priceValidUntil` (fixed below). Otherwise OK |
| Blog posts | 514 posts: cover, alt, seoTitle ≤60, seoDesc, Article JSON-LD | 0 defects |
| Internal links in post bodies | 1,814 targets, all scanned | 0 dead |
| `sitemap.xml` index | 667 URLs. The blog child has 496 (514 minus 18 merged 308s). The deals child has 100 | OK, by design |
| `robots.txt` | 16 user-agent blocks, AI crawlers allowed | OK |
| `llms.txt` / `llms-full.txt` | 200, 17,503 bytes / 200, 40,020 bytes | OK |
| noindex rule | only `dealIndexable` slugs (top 100, LIVE, priced, with an image) are indexable | OK |

## Defect: stale price check on top-100 deals

`dealPriceCheck` (`apps/web/src/lib/site.ts`) reads `priceHistory[0].postedAt`, or `createdAt` if there is no history. A check older than 14 days means no `priceValidUntil`. Earlier reprices were done with direct Prisma scripts that wrote no PriceHistory row, so 93 of the top 100 looked stale even where the price was right.

**Fix:** every Amazon ASIN was re-read in the logged-in Playwright tab (`#corePriceDisplay .a-price-whole`, M.R.P. from `#centerCol`, `#availability` plus add-to-cart). The 9 Flipkart PDPs were read through ld+json in the tab.

| Outcome | Count | Action |
|---|---|---|
| Matched within ±₹1 | 19 | PriceHistory row written |
| Price drifted | 64 (63 plus #16177) | In one transaction: price, mrp, discountPct, ₹ amount in title and description, plus a PriceHistory row |
| Unavailable | 10 | Set to EXPIRED. 8 show "Currently unavailable", and 2 have no featured offer (B0G5ZBGVQ4, B0DYYK1SF6). Pages stay live with the EXPIRED banner |
| Skipped | 1 | #2012: broken affiliate URL `flipkart.com/indiafreestuff/p/indiafreestuff?pid=DEOGUF87GVQAZ5N6`, still stale |

- **Notable drifts:** 2308 ₹9,999→10,499; 4000 ₹9,500→14,442; 1838 ₹79,999→99,999; 4179 ₹2,101→3,606; 1953 ₹1,299→2,380; 1444 ₹38,984→34,742; 2279 ₹1,799→1,399; 4050 ₹2,199→1,499; 16177 philips-gc1905 ₹1,197→1,421 (this closes the schema-audit 11-29 item).
- **Flipkart:** all 9 were in stock and all 9 had drifted.
- **After the fix:** 0 title ₹ / price mismatches. All 83 rechecked pages serve `priceValidUntil` on prod.
- **Self-inflicted, cleaned up:** a leftover command at the end of a verify line ran the apply script a second time. That created 82 duplicate PriceHistory rows at the same price; titles were untouched because the swap was already a no-op. I deleted the 82 later duplicates and kept the first row for each deal. PriceHistory rows from the last 3 hours: 83 (82 plus #16177), which is correct.

## Top-100 index set after the fix

- `/deals/top-indexable` (API) drops the 10 EXPIRED pins (the pin query is LIVE-only) and backfills their slots with 10 click-ranked deals: Dabur Glucoplus-C, Ekan comb set, Engage Homme EDP, F Gear Akira, Funskool Icky Picky, Jade Julie pajama set, Kuber flower pots, Lakme Vitamin C, Odonil neem, Philips Moonglade.
- The web app caches that list for 1800s, and the sitemap ISR refreshes every 1800s. Until the cache turns over, the sitemap still lists the 10 EXPIRED pins (which serve noindex because they are EXPIRED), and the 10 new fills serve noindex too, because the web app doesn't yet see them in its top set. Sitemap vs API: 10 slugs differ in each direction. **This clears itself within about 30 minutes.** No action needed.
- **Real cost:** 10 GSC-proven pin slots now go to low-value click fills. These pins need re-pinning from GSC, with fresh proven slugs in `apps/api/src/deals/gsc-proven.ts` (the last pin was 11-27).

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the 93 slugs plus the Philips slug (slug mode adds 3 hub/sitemap URLs). **HTTP 200, 96 URLs.**
- **Sitemap:** the deals child gets the new top-100 set at the next ISR refresh (≤30 min). There are no new static routes.
- **llms.txt:** generated on each request from `getDeals()`, so prices are current.
- **Revalidate:** not needed, because deal pages are `force-dynamic`. Prod has no `REVALIDATE_SECRET` (it is only in `.env.example` and is not in the pm2 env), so `/api/revalidate` always returns 401. Low impact today. If ISR pages come to depend on it, it needs setting, which is a credentials change, so ask the owner first.

## Root cause (tooling)

A reprice done through a direct Prisma script must also `priceHistory.create({dealId, price})`. Otherwise the schema goes stale after 14 days even when the price is right. The API path (`deals.service.ts`) already writes the row.

## CEO audit (about 06:18 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.21s, `/offers` 0.11s, `/blog` 0.61s, `/sitemap.xml` 0.06s, `/feed.xml` 0.10s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,242 / 0 / 0 / 0 | OK. Down 10 from 17,252 because of the 10 EXPIRED above |
| Newest deal / broadcast cursor | #17859 / 17859 | OK, caught up |
| Posts on 11-29 (IST) | 1 / 514 total / coverless 0 | OK, CONTENT-SEO runs at about 06:39 IST and brings it to 2 |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. 11-26 IST had 0 posts (outage gap, history). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
