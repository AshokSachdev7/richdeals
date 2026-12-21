# GSC Request indexing 2026-12-21 (~10:50 IST)

**Result: 1/10 requested, then QUOTA.** `data/gsc-requested.json` now has 62 entries.

| URL (/blog/…) | Prior status | Result |
|---|---|---|
| bluetooth-label-maker-for-home-india-2026 (#694) | discovered | ok |
| find-hub-tracker-tag-india-pixel-tag-vs-budget-tags-2026 (#695) | unknown | **QUOTA**, stopped |

The quota is a rolling ~24h window, and yesterday's 10 went in at about 10:50 on 12-20, so the window had not fully reset. Same failure mode as 12-16. The 8 remaining picks were not attempted and stay unrequested for the next run: #695 tracker tags, stand mixer vs hand mixer, phone tripod vs selfie stick vs gimbal, yoga mat thickness, garment steamer vs steam iron, on-ear vs over-ear, robot vs stick vacuum, quartz vs automatic vs solar watch, steel vs glass lunch box.

**Fix for the next run:** the cron fires at 10:47, about 24h after the previous batch. Run it a little later (11:30 or after) so the rolling window clears. Not changed this tick (session context about 89%).
