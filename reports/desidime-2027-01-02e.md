# DesiDime ingest 2027-01-02e

Fired about 08:29 IST. Discovery 08:31 to 08:32 IST. Nothing was pushed.

**Result: 0 new deals live.** 28 cards discovered, 11 resolved, 9 already in DB, 2 rejected earlier, 0 fresh. The other 17 cards were dropped by the junk and store filters.

## Not published

- Already in DB: 9 products. Their DB prices were not compared with the live price this tick.
- #21174 Circle Eliminator X5: the card again shows ₹3,081 against ₹3,423 in our DB. The live sticker was ₹3,423 when read at 02:36 IST; it was not re-read this tick, so no reprice.
- Rejected earlier: fe25f027ba63 (Reliance Digital charger), 80de972d3d75 (JioMart bottle).

## Freshness

No batch this tick, so no IndexNow or Bing ping was needed.

## CEO audit (08:36)

Home, /offers, /blog, /sitemap.xml, /feed.xml, /llms.txt and /api/deals all returned 200 (slowest 0.56 s). Live 20,227, expired 822, pending 0, null price 0, null image 0. Posts today 2 (target 2-3, next CONTENT-SEO 12:39), none without cover or SEO fields. Broadcast cursor 21199, equal to the DB max. C: 40 GB free. Unpushed commits 0. Crons: not read this tick; last CronList read 07:07 IST, 11 of 11 present.
