# DesiDime ingest · 2 January 2027 · 16:13 IST

**Blocked at discovery.** The local timer recorded one dispatch at 16:13:02 IST. The previous report was g. The standard ingest script returned zero cards from both /new (5,139 bytes) and the homepage (5,124 bytes). The richDeals Playwright profile received HTTP 403 on /new with a security verification page and no articles. Stopped further DesiDime requests under the backoff rule. The number of available deals is unknown.

The candidate file contained an empty array. No product IDs reached filtering, duplicate review or merchant verification. No deals were published or repriced, so there were no new slugs for IndexNow. Leave discovery to the next scheduled run at 18:13 IST.

## CEO audit

- Home, offers, blog, sitemap, RSS, llms.txt, deals API and child sitemap all returned HTTP 200. The API and database both counted 20,241 live deals. RSS contained 50 items and the child sitemap contained 577 URLs.
- No live deals lacked a price or image. No pending reviews. Of 822 expired records, 184 had null prices and 81 had null images. The broadcast cursor matched maximum deal ID 21213.
- All 599 published posts had covers, SEO titles and descriptions. Daily publication counts from 27 December to 2 January IST were 4, 4, 3, 3, 3, 3 and 3.
- C drive had 39.87 GB free. HEAD matched origin/master before the report. All 11 scheduled expressions matched the roster, and both the timer and CLI were running. Expiry remains 9 January at 15:05:06 IST.
