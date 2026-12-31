# GSC Request Indexing, 31 December 2026

**1 of 10 guides requested.** The daily quota ran out after the first one.

| Guide | Prior status | Result |
|---|---|---|
| [hair-clipper-vs-trimmer-which-to-buy-india](https://richdeals.in/blog/hair-clipper-vs-trimmer-which-to-buy-india) | unknown | Indexing requested |
| rechargeable-vs-battery-torch-which-to-buy-india | discovered | quota exceeded |
| which-doormat-to-buy-india-coir-cotton-pvc-diatom-size-guide | unknown | quota exceeded |
| which-clothes-hanger-to-buy-india-plastic-wooden-velvet-steel | discovered | quota exceeded |
| carpet-size-guide-feet-cm-living-room-sofa-bed-dining-table-india | unknown | quota exceeded |
| is-stabilizer-required-for-refrigerator-size-voltage-range-india | unknown | quota exceeded |
| immersion-rod-vs-geyser-india-2026 | indexed | already on Google, not requested |
| glassline-vs-stainless-steel-geyser-tank-which-lasts-longer-india | discovered | quota exceeded |
| puffer-vs-quilted-vs-fleece-jacket-which-winter-jacket-india | unknown | quota exceeded |
| smart-plug-10a-vs-16a-which-to-buy-ac-geyser-india | discovered | quota exceeded |
| steam-iron-vs-dry-iron-india-2026 | unknown | quota exceeded |
| cat6-vs-cat5e-vs-cat7-lan-cable-which-to-buy-india | unknown | quota exceeded |
| sandwich-maker-toast-vs-grill-vs-3-in-1-which-to-buy-india | unknown | quota exceeded |

- Pre-check: 13 of 13 return 200, are `index, follow`, self-canonical and were not in the log.
- Prior status: 8 unknown to Google, 4 discovered but not crawled, 1 already indexed.
- Script fault: the tick says to stop on a quota error. The script did not recognise the message and tried the remaining guides too. The next run must break on `/quota exceeded/i`.
- Likely cause of the early limit: yesterday's requests still count in a rolling 24-hour quota. This is inferred, not verified.
- Requesting indexing does not guarantee it. Re-check with `gsc-inspect.mjs` in about a week.
- Log: `data/gsc-requested.json` now holds 111 entries. Quota failures are left out so they get retried.
- Next in line: the 11 guides that hit the quota.
