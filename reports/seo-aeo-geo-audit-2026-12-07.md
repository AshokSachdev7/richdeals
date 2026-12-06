# SEO / AEO / GEO audit: why traffic isn't growing (2026-12-07)

## The data (GSC API, 120 days)

| Half-month | Clicks | Impressions |
|---|---|---|
| Aug a / b | 1 / 1 | 66 / 165 |
| Sep a / **Sep b** | 5 / **357** | 156 / **6,153** (5-day Merchant Listings test; Google pulled it on 09-28) |
| Oct a / b | 6 / 3 | 152 / 108 |
| Nov a / b | 0 / 1 | 67 / 83 |
| Dec 1 to 4 | 1 | 37 |

**The site has never had real organic traffic.** Outside the September Shopping test, it gets about 2 to 10 impressions a day at an average position of about 50.

## Root cause (URL Inspection API, 21 sampled sitemap URLs)

| Result | Count |
|---|---|
| Submitted and indexed | 6 (homepage, /stores/amazon, 1 deal, 2 blog posts) |
| **URL is unknown to Google** (never fetched) | **8** (7 of them blog posts) |
| Discovered / Crawled, currently not indexed | 5 |
| Excluded by noindex (stale crawl, before the top-100 pin) | 2 |

- **Technical: clean.** robots.txt allows all crawlers, the homepage is `index, follow`, the canonical is correct, http → https returns 301, and the 6 core endpoints return 200. On-page has also been clean in the daily seo-audit-fix reports.
- **The problem is discovery plus site quality.** Google sees about 17,800 thin affiliate deal pages (99% noindex) and spends its small crawl budget there. It has never fetched most of the 510 blog posts. Those posts sit only inside `/blog` pagination (30 per page, about 17 pages deep).
- **Authority is close to zero, with almost no backlinks** ([[traffic-ceiling]]). That is why even the indexed pages rank around position 50.
- `www.richdeals.in` **does not resolve at all**. Any link or bookmark to www fails.

## Fixed and shipped (commit 8ba6838, deployed, verified on prod)

1. **The sitemap index now lists only the blog sitemap** (owner directive). The pages and deals sitemaps still exist, and already-indexed pages stay indexed.
2. The **blog sitemap leads with the `/guides` and `/blog` hubs** (512 URLs).
3. **New `/guides` page:** one flat list of all 510 live guides, linked from the homepage. Every post is now 2 clicks from the homepage instead of up to 17 pages deep.
4. **`llms-full.txt` lists every guide** (510 lines with title, description and URL) for ChatGPT, Perplexity, Claude and Google AI. Before, `llms-full.txt` listed 1 guide and `llms.txt` listed 31.
5. **Both sitemaps were resubmitted to Google through the GSC API** (HTTP 204), and the stale `http://` sitemap entry was deleted.
6. **IndexNow: HTTP 200 for 515 URLs.** This covers Bing, which feeds ChatGPT search and Copilot.
7. New tool: `apps/api/scripts/gsc-inspect.mjs`, a GSC URL Inspection sampler.

## What will actually move traffic, in order

1. **Backlinks.** This is the ceiling. Real links come from guest posts, PR mentions and Indian deal or tech directories. Posting outside the site is owner-gated.
2. **Request indexing in the GSC UI** for the 10 best guides a day. The UI quota cannot be used through the API.
3. **Prune or merge near-duplicate posts** (the best-X-under-Y and free-samples clusters, see [[dup-slug-thin-content]]). Fewer, stronger pages raise the site's quality score.
4. **Add DNS for www** (a CNAME or A record at the registrar) with a 301 to the apex. This needs the owner's registrar login.

Expect 2 to 8 weeks for Google to re-crawl and re-evaluate. No legitimate change produces traffic overnight. Shortcuts such as abusing the Indexing API for non-job pages or buying spam links risk a manual action that would zero the site.
