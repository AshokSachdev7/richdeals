# GSC Request indexing 2026-12-23 (~10:50 IST)

**Result: 1 of 7 requested, then quota.** The daily quota is a rolling 24h window. Yesterday's 10 requests went in at about 10:50 to 11:05 IST on 12-22, so the window had not fully cleared at 10:47. This is the same pattern as 12-21.

| # | /blog/ slug | Prior status | Result |
|---|---|---|---|
| 1 | rat-trap-cage-vs-glue-pad-vs-poison-humane-home-india-2026 (#702) | unknown | ok |
| 2 | inner-lid-vs-outer-lid-pressure-cooker-which-to-buy-india-2026 (#701) | discovered | QUOTA, stopped |

Still queued: #701, #700 baby-walker-vs-push-walker, steel-vs-glass-vs-insulated-lunch-box, motorised-vs-manual-recliner, belt-size-guide, hair-straightener-ceramic-vs-titanium. `data/gsc-requested.json` now has 73 entries.

**Fix-forward:** move this cron from 10:17 to about 11:30 IST so the previous day's window has cleared. This is the second day in a row the 10:47 run hit quota after one request.

**Applied:** the cron was moved to `7 11 * * *` (job aca45d30; the old job 43155423 was deleted). The roster and CLAUDE.md are updated. Its next run is today at about 11:37, when yesterday's 10 requests are past 24h, so roughly 9 slots should be free for the 6 queued slugs.

## Second run (about 11:40 IST, after moving the cron to 11:07)

**6 of 6 requested, no quota hit.** This confirms the reschedule works: yesterday's requests had aged past 24h.

| # | /blog/ slug | Prior status | Result |
|---|---|---|---|
| 3 | inner-lid-vs-outer-lid-pressure-cooker-which-to-buy-india-2026 (#701) | unknown | ok |
| 4 | baby-walker-vs-push-walker-india-which-is-safer (#700) | discovered | ok |
| 5 | steel-vs-glass-vs-insulated-lunch-box-office-school-india | discovered | ok |
| 6 | motorised-vs-manual-recliner-sofa-india-2026 | unknown | ok |
| 7 | belt-size-guide-leather-vs-pu-vs-canvas-india | discovered | ok |
| 8 | hair-straightener-ceramic-vs-titanium-temperature-by-hair-type-india | discovered | ok |

12-23 total: **7 requested** (1 at 10:50 plus 6 at 11:40). `data/gsc-requested.json` now has 79 entries. The whole recent queue is cleared.
