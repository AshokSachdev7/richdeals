# Traffic deep scan, 2026-12-26

**Conclusion:** no sign of a penalty or a blocking technical fault. The likeliest cause is very low site authority: Google crawls few guides and ranks the ones it knows at positions 40-100. This is an inference from the data below, not something Google states.

| Check | Result |
|---|---|
| GSC, 27 Nov to 24 Dec | 4 clicks, 178 impressions |
| Ranking | "flipkart offers" 69.5, "best deals today" 49 |
| Guides in the index (all 551 sitemap URLs inspected) | 164 indexed, 311 unknown to Google, 58 discovered, 18 crawled but not indexed |
| Past traffic | 306 clicks in 120 days came from the Merchant Listings surface, which stopped 28 Sep |
| Manual action / security issue | None (checked 24 Dec, not rechecked) |
| External backlinks in GSC | 1 (checked 24 Dec, not rechecked) |
| Domain registered | 21 Jul 2026, about 5 months old |
| Main endpoints, robots.txt, sitemap | 200, crawl allowed, 0 sitemap errors |
| Near-duplicate guides (year/India variants) | None left in the sitemap |

## Googlebot crawl, 19 Nov to 26 Dec (matched by user agent, not verified by IP)
- 6,780 hits: 242 on `/blog*`, 3 on `/guides`.
- 3,214 hits on 309 root-level pages. 40 of those are in the current top-100 (600 hits); the other 269 took 2,614 hits.
- So Google is re-crawling a small set of old deal pages, not all 18.7k deals.

## Request Indexing
Of 51 guides requested by hand, 34 are indexed (67%). Of 500 not requested, 130 are (26%). Requested pages were hand-picked, so this is not a controlled comparison.

## Fixed
`/favicon.ico` was missing. About 23k requests from about 11.9k IPs got a 404 between 23 and 26 Dec, nearly all with an Edge new tab page (ntp.msn.com) referrer. Now 200. These are icon loads, not visits; why Edge shows our icon is unknown. No Google traffic gain is expected from this.

## Open
1. Backlinks: outreach list in `data/backlink-prospects.md` (owner sends).
2. `www.richdeals.in` has no DNS record (owner, registrar).
3. Playwright MCP is not connecting, so Request Indexing, Telegram and Amazon checks are blocked until `/mcp` reconnects it.
