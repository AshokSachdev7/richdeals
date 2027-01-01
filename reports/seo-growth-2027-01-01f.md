# SEO-GROWTH, 1 Jan 2027 (f): slot B, CTR fix

Fired about 15:52 IST.

## Result

No page changed, so no ping and no deploy. One page meets the rule (20 or more impressions, CTR under 1%), and its title was already rewritten on 27 December.

## Data

Search Console API, page dimension, `sc-domain:richdeals.in`, 3-30 December 2026: 72 rows, 5 clicks, 251 impressions. Pages with 10 or more impressions:

| Page | Clicks | Impressions | Position | CTR |
|---|---|---|---|---|
| / | 4 | 44 | 22.2 | 9.1% |
| /stores/flipkart | 0 | 21 | 61.2 | 0% |
| /blog/aluminium-vs-hard-anodised-vs-steel-pressure-cooker-india | 0 | 15 | 4.7 | 0% |
| /blog/how-to-set-curd-in-winter-india-yogurt-maker-vs-hacks | 0 | 11 | 73.9 | 0% |
| /freebies | 0 | 11 | 60.6 | 0% |

## Reading

- /stores/flipkart: at position 61 the limit is probably ranking, not the snippet (inferred). Review from about 10 January, when the new title has two weeks of data.
- Pressure cooker post: good position, but 15 impressions are too few to judge CTR.

## CEO audit (16:38)

Home, /offers, /blog, /sitemap.xml, /feed.xml, /llms.txt and /api/deals all returned 200 (slowest 0.58 s). Live 20,040, expired 823, pending 0, null price 0, null image 0. Posts today 3, none without cover or SEO fields. Broadcast cursor 20979 against DB max 21013: the external broadcast job was still working through the 16:23 batch. C: 41 GB free. Unpushed commits 0. Crons 11 of 11 (checked 15:52).
