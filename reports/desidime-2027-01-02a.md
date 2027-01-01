# DesiDime ingest, 2 Jan 2027 (a), 00:29 IST tick

**Result: 0 new deals.** Three fresh products were found and all three were left out.

| Step | Result |
|---|---|
| Cards discovered | 31 |
| Resolved to a product | 4 |
| Already in the database | 1 |
| Fresh products | 3 |
| Published | 0 |

Left out:

- B0GPJN612Y (Jmax 1000 ml steel bottle): live price 349, card said 146.
- B08SM7JH9T (Goodies dog dental bar): live price 780, card said 199.
- JioMart 62594781 (Hindflame steel bottle, pack of 6): price 278 matches, but the page MRP of 4,799 conflicts with the card's 1,305 and the rating is 1.8 from 8 ratings.

Nothing was published, so there was no IndexNow ping.

## CEO audit (00:46)

Home, /offers, /blog, /sitemap.xml, /feed.xml, /llms.txt and /api/deals all returned 200 (slowest 0.50 s). Live 20,165, expired 822, pending 0, null price 0, null image 0. Posts today 1, none without cover or SEO fields. Broadcast cursor 21135 against newest deal 21137, two behind because the last deals were pushed minutes earlier. C: 40 GB free. Unpushed commits 0. Crons 11 of 11 (checked 00:38).
