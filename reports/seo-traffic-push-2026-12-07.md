# SEO / AEO traffic push, 2026-12-07 (owner: "SEO ya AEO me jugad lagana, sitemap se deals remove karni to bhi kar")

## Where we stand

- **Deals are already out of the sitemap.** The sitemap index has been blog-only since commit 8ba6838 this morning. Deal pages stay live but are not submitted (99% are `noindex,follow`; the top-100 stay indexable).
- **The root problem is crawl starvation** (audit `seo-aeo-geo-audit-2026-12-07.md`). Google spends its small crawl budget on about 17.8k thin deal pages and has never fetched most of the 512 guides.

## Shipped today

### 1. "Buying guides" block on every deal page (commit fb4b89f, deployed, verified on prod)

- **Before:** each deal page linked about 12 other noindex deals and **0 blog posts**. Googlebot crawled deal → deal → deal and never reached a guide.
- **Now:** every deal page links 4 guides, topic-matched on title tokens. Ties break on a slug hash, so different deals surface different guides.
- **Measured on prod:** 25 deal pages gave 100 guide links covering **72 distinct guides**, so the crawl spreads across the archive. The steam-iron deal links 3 steam-iron guides.
- **Plumbing:** a new `/posts?lite=1` (404 KB, no body; the full list is 3.7 MB), memoised in-process for 10 minutes, so force-dynamic deal pages don't refetch it per request.
- **Readers also benefit:** comparison context next to the price, plus a link to `/guides`.

### 2. GSC "Request indexing" for 10 never-crawled URLs (priority crawl queue)

The Playwright richDeals profile is logged into Search Console. Requests go through the normal UI, which is legitimate use of the owner's own property. That is not the Indexing API, which is restricted to job and broadcast pages.

| URL | Status before | Result |
|---|---|---|
| /guides | Discovered – not indexed | Indexing requested |
| /blog/ro-vs-uv-vs-uf-water-purifier-which-to-buy-by-tds-india | Unknown to Google | Indexing requested |
| /blog/geyser-6-5-bar-vs-8-bar-high-rise-flat-which-to-buy-india | Unknown to Google | Indexing requested |
| /blog/newborn-baby-blanket-winter-india-wrapper-vs-flannel-vs-sherpa | Unknown to Google | Indexing requested |
| /blog/sweatshirt-vs-hoodie-vs-sweater-which-is-warmest-india | Discovered – not indexed | Indexing requested |
| /blog/induction-vs-lpg-gas-cost-per-month-which-is-cheaper-india | Discovered – not indexed | Indexing requested |
| /blog/ink-tank-vs-laser-printer-for-home-which-to-buy-india | Unknown to Google | Indexing requested |
| /blog/otg-vs-convection-microwave-vs-air-fryer-india | Unknown to Google | Indexing requested |
| /blog/secret-santa-gifts-under-500-india-2026 | Discovered – not indexed | Indexing requested |
| /blog/fairy-lights-battery-vs-usb-vs-plug-in-which-to-buy-india | Discovered – not indexed | Indexing requested |

These are logged in `data/gsc-requested.json`.

### 3. New daily cron: GSC-REQUEST-INDEX (`17 10 * * *`)

- Requests 10 new guides a day, never repeating, in-season ones first. At that rate the whole archive is covered in about 50 days.
- Added to `.claude/cron-schedules.md` and CLAUDE.md (the roster is now 9 jobs) and created in this session.

## Considered and not done

- **Merging more duplicate posts:** the 5 remaining slug clusters are price-tier variants ("under ₹1,000" against a general list). Those are distinct search intents; the 18 true duplicates were merged earlier.
- **Black-hat shortcuts** (Indexing API abuse, bought links, doorway pages, fake reviews): any of these risks a manual action that would zero the site.

## What still needs the owner (biggest remaining levers)

1. **Backlinks.** Domain authority is the ceiling: even indexed pages sit around position 50. Guest posts, deal and tech directory listings, PR. Posting outside the site is owner-gated.
2. **www DNS** (a CNAME or A record at the registrar, then a 301 to the apex). `www.richdeals.in` does not resolve today.
3. **Bing Webmaster Tools verify.** Bing feeds ChatGPT search and Copilot (AEO). IndexNow is already wired.

## Measure

Around 12-14, run `node apps/api/scripts/gsc-inspect.mjs` on the 10 URLs above plus a random guide sample. **Success = the "unknown to Google" count falls.** GSC impressions follow in 2 to 8 weeks.
