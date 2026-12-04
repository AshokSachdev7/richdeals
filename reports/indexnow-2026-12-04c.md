# INDEXNOW tick — 2026-12-04c (~13:18 IST)

**Result:** Window 07:17 → 13:17 IST. **11 new deals + 3 repriced + 0 posts + 3 hubs = 17 URLs, IndexNow HTTP 200.** This was the **last INDEXNOW cron run**: job 2096fc2b hit its 7-day expiry and was deleted by the scheduler. Not recreated; the owner can say "restore all crons".

## Slugs pinged

**New deals (11, all LIVE)**
- #18364 `/head-shoulders-cool-menthol-anti-dandruff-shampoo-1l-13277570` (Myntra)
- #18365 `/elastic-crepe-bandage-sports-wrist-wrap-6cm-x-4m-121-84-off-b0bvjdyshg`
- #18366 `/bio-th-yellow-lens-night-driving-glasses-for-men-women-179-94-off-b0fx9vmyp7`
- #18367 `/crompton-star-lord-5w-round-junction-box-downlighter-105-58-off-b0cw1wwrv6`
- #18368 `/la-verne-heavy-winter-500-gsm-double-bed-blanket-brown-white-30550323` (Myntra)
- #18369 `/ayuorganix-premium-anjeer-dried-figs-500g-b0hdfzwqy1`
- #18370 `/rr-signature-400mm-zello-pedestal-stand-fan-2-yr-warranty-1-986-50-off-b0d9wb3c3m`
- #18371 `/i-blason-halo-clear-case-for-iphone-13-pro-max-100-95-off-b09d2zh5hl`
- #18372 `/biosoft-roll-on-wax-heater-for-100ml-refills-1-224-28-off-b08f55r4hd`
- #18373 `/amazon-brand-solimo-2000-1000w-room-heater-with-thermostat-1-099-45-off-b07vx71fzp`
- #18374 `/dermdoc-spf-50-ultra-light-daily-glow-sunscreen-70-gm-266-24-off-edff4a95628b` (Purplle)

**Repriced (3, from PriceHistory rows whose postedAt falls in the window; initial rows of new deals excluded)**
- #2286 ₹225 (PH #19102) `/disano-classic-peanut-butter-creamy-924g-25g-protein-roasted-peanuts-zero-choles-b0bfdhclr6`
- #13359 ₹589 (PH #19109) `/aghnai-premium-anjeer-dried-figs-1-kg-500-g-x-2-b0hdg8ngzg`
- #12628 ₹299 (PH #19115) `/boat-flexicharge-401-4-in-1-60w-cable-carbon-black-b0gzwd7lf9`

**Posts:** none in the window. The 12-04 posts #656 and #657 predate it.

**Hubs:** `/`, `/offers`, `/sitemap.xml`

## CEO audit (~13:18 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 (13:18) | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,752 / 0 / 472 (13:07) | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18374 | OK |
| Posts | 525, 0 coverless, 0 seo-less; 2/day IST 11-30 → 12-04 | OK |
| Crons | **6/9.** INDEXNOW 2096fc2b, SITEMON a69a0b77 and IFS f2d3ad35 expired at 7 days and were not recreated | FLAG |
| Unpushed commits | 0 before this report | OK |

## Rot flagged

- **No automatic IndexNow, SITEMON or IFS ticks from now on.** Deal ticks still ping per batch (freshness rule), so new deals are covered. The 6-hourly sweep of repriced rows is not.

## Still open (carried)

- **Reprice the top-100 pins and write PriceHistory rows: 4 pins pass 7 days on 12-05, 82 on 12-06.**
- The IFS 12-04e tick did not ship. The 38 resolved ASINs are in the session scratchpad (`ifs-asin-res.json`).
- The IFS redirector is dead. The thumb-id fallback only works for Amazon.
- Only about 6 of the 13 Telegram groups are active.
- `affiliate()` nulls DesiDime Flipkart `/a/p/b?pid=` URLs.
- #2012 has a broken Flipkart URL (it is un-pinned and noindex).
- Prod has no REVALIDATE_SECRET. Adding one touches credentials, so it is the owner's call.
