# GSC Request indexing 2026-12-23 (~10:50 IST)

**Result: 1 of 7 requested, then quota.** The daily quota is a rolling 24h window. Yesterday's 10 requests went in at about 10:50 to 11:05 IST on 12-22, so the window had not fully cleared at 10:47. This is the same pattern as 12-21.

| # | /blog/ slug | Prior status | Result |
|---|---|---|---|
| 1 | rat-trap-cage-vs-glue-pad-vs-poison-humane-home-india-2026 (#702) | unknown | ok |
| 2 | inner-lid-vs-outer-lid-pressure-cooker-which-to-buy-india-2026 (#701) | discovered | QUOTA, stopped |

Still queued: #701, #700 baby-walker-vs-push-walker, steel-vs-glass-vs-insulated-lunch-box, motorised-vs-manual-recliner, belt-size-guide, hair-straightener-ceramic-vs-titanium. `data/gsc-requested.json` now has 73 entries.

**Fix-forward:** move this cron from 10:17 to about 11:30 IST so the previous day's window has cleared. This is the second day in a row the 10:47 run hit quota after one request.

**Applied:** the cron was moved to `7 11 * * *` (job aca45d30; the old job 43155423 was deleted). The roster and CLAUDE.md are updated. Its next run is today at about 11:37, when yesterday's 10 requests are past 24h, so roughly 9 slots should be free for the 6 queued slugs.
