# SEO-GROWTH, 2 Jan 2027 (b): slot B, CTR fix

Fired about 03:58 IST.

## Result

No page changed. Only one page meets the rule (impressions >= 20 and CTR < 1%), and its title was already rewritten on 27 December. No IndexNow ping and no deploy, because nothing changed.

## Data

Search Console, 28 days (3 to 30 December 2026): 72 pages, 5 clicks, 251 impressions. Same totals as the 1 January pull. Pages with at least 10 impressions:

| Page | Clicks | Impressions | Position | CTR |
|---|---|---|---|---|
| / | 4 | 44 | 22.2 | 9.1% |
| /stores/flipkart | 0 | 21 | 61.2 | 0% |
| /blog/aluminium-vs-hard-anodised-vs-steel-pressure-cooker-india | 0 | 15 | 4.7 | 0% |
| /blog/how-to-set-curd-in-winter-india-yogurt-maker-vs-hacks | 0 | 11 | 73.9 | 0% |
| /freebies | 0 | 11 | 60.6 | 0% |

## Reading

- `/stores/flipkart`: at position 61, ranking is the likely limit, not the title (inferred). Review the 27 December rewrite from about 10 January.
- Pressure cooker post: position 4.7 with 0 clicks, but 15 impressions is below the threshold. Watch it.
- 90-day cross-check, pages with >= 20 impressions and CTR < 1% (impressions / position): `/stores/flipkart` 46 / 55.5, `/freebies` 39 / 38.7, Klapp cricket bat deal 36 / 3.4, Pears body wash deal 29 / 1.0, `/category/shopping-category/fashion` 22 / 55.5. The bat, body wash and fashion pages have under 10 impressions in the last 28 days, so most of their impressions are older. No rewrite.

## CEO audit (04:01)

Home, /offers, /blog, /sitemap.xml, /feed.xml, /llms.txt and /api/deals all returned 200 (slowest 0.49 s). Live 20,226, expired 822, pending 0, null price 0, null image 0. Deals today 68. Posts today 1, none without cover or SEO fields. Broadcast cursor 21198 = DB max. C: 40 GB free. Unpushed commits 0. Crons 11 of 11 (checked 04:01).
