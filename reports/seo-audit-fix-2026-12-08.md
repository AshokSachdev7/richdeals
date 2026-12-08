# SEO-AUDIT-FIX 2026-12-08 (~06:05 IST)

**Result: 2 real fixes shipped.**

1. Stale nginx-cached pages were purged, and the deploy script now purges the cache on every deploy.
2. 52 top-100 pins were re-verified against their PDPs before their Offer `priceValidUntil` lapsed. That closes the risk raised in schema-audit 12-08a.

No web or api code changed, so no build or deploy was needed. IndexNow returned HTTP 200 for 56 urls.

## Technical sweep: clean

| Check | Value |
|---|---|
| robots.txt | 200; AI-bot allow rules; `Sitemap: https://richdeals.in/sitemap.xml` |
| Sitemap index | Blog only (by design since 8ba6838). Blog child has 517 URLs: 515 live guides (533 posts minus 18 308 redirects) plus the `/guides` and `/blog` hubs |
| llms.txt / llms-full.txt | 200 / 200 (16.9 KB / 195.7 KB) |
| Canonical + H1 | Self-canonical and exactly 1 `<h1>` on `/`, `/offers`, `/blog`, `/guides`, `/stores/amazon`, a new post and a new deal |
| Robots meta | Indexable pages: `index, follow, max-image-preview:large, max-snippet:-1`. Non-top-100 deal: `noindex, follow` (by design) |
| Titles | 44–65 characters. `/stores/amazon` (65) and `/offers` (63) are slightly long but acceptable, so they were left alone |

## Fix 1: stale nginx proxy cache (prod infra, safe)

- **What was wrong:** bare `/offers` was serving `robots: index, follow` without `max-image-preview:large`. `/offers?cb=…` served the correct tag.
- **Root cause:** aaPanel nginx `proxy_cache cache_one` (`/www/server/nginx/proxy_cache_dir`) honours Next's `s-maxage=31536000` on prerendered pages. The deploy rebuilds `.next` and restarts pm2 but never purges nginx, so prerendered routes stay stale for up to a year. The prerendered `offers.html` on disk was already correct (built after 4ebb672).
- **Scope:** grepping the cache dir for the old bare robots tag found exactly 2 stale entries, `/offers` and `/submit`. Both files were purged, and both now serve the correct tag.
- **Permanent fix:**
  - `/opt/richdeals-deploy.sh` now runs `find /www/server/nginx/proxy_cache_dir -type f -delete` right after `pm2 restart`.
  - A backup is at `/opt/richdeals-deploy.sh.bak-20261208`, and `bash -n` passes.
  - Note: the deploy script lives on the VM, not in git.

## Fix 2: top-100 Offer freshness (52 pins last checked 11-28 to 12-01)

All 52 PDPs were read: 45 Amazon in the logged-in tab, 7 Flipkart through in-tab ld+json.

| Outcome | Count | Action |
|---|---|---|
| Price unchanged | 20 Amazon + 1 Flipkart | PriceHistory row written (priceValidUntil now about 12-22) |
| Price moved | 20 Amazon + 6 Flipkart | Reprice: price, MRP and discountPct, plus the ₹/% and "checked on" date swapped in title, description and howTo, plus a PriceHistory row. No stale ₹ figure is left in any copy (checked by script) |
| No buy box (no price, no add-to-cart) | 5 Amazon (#4032, #4108, #4166, #1489, #2479) | Set to **EXPIRED**. Pages stay live with the EXPIRED banner (never 404) and leave the index set. The top-100 refilled automatically with fresh rows |

**Notable reprices:**

- #3951 B0DP4CD8W3: ₹679 → ₹1,949
- #3484 B07X8FWFMB: ₹675 → ₹1,199 (no discount now, 0%)
- #4030 Flipkart: ₹5,699 → ₹4,299

**MRP accuracy:** 6 Amazon rows had a DB MRP that disagreed with Amazon's savings %. Their exact buy-box strike was re-read rather than estimated from the savings %: ₹37,631, ₹900, ₹6,999, ₹215, ₹3,999 and ₹3,090.

**Copy fix:** the Apple Watch SE 3 (#3516) description said "₹1,401 under list". It now reads "₹4,401" (₹25,900 − ₹21,499).

**After:** top-100 = 100 LIVE, **0 pins with priceValidUntil under 7 days**, 0 over 14 days.

## Freshness

IndexNow returned HTTP 200 for 56 urls: the 52 touched deal pages (including the 5 expired), `/offers`, `/submit`, plus `/`, `/offers` and the sitemap added by slug mode. The sitemap needs no change (deals are not in the index by design), and llms.txt is force-dynamic.

## Side note

While reading PDPs, the Telegram tab was accidentally navigated to Amazon (it was the current tab). It was restored to `web.telegram.org/a/` and the sidebar is back with 25 chats. No TG tick was affected.

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints | 200 (sitemon 12-08f + this sweep) |
| LIVE / PENDING / EXPIRED | 17,939 / 0 / 489 (+5 expired pins) |
| LIVE null price / null image | 0 / 0 |
| Posts | 533, 12-08 IST = 2. CONTENT-SEO is next at 06:30 |
| Unpushed commits | 0 before this report |
