# DesiDime 2026-12-23c (~04:50 IST)

**Result: 0 pushed.** Stage 1 found 33 cards: 12 resolved to products, 6 were already in the DB, 5 were rejected within the last 24h, and 1 was fresh.

| Item | DesiDime price | Verified | Outcome |
|---|---|---|---|
| DIVISIVE men cotton-linen relaxed trousers (B0DK72KQ2Z) | ₹348 | PDP ₹463 / ₹2,799 | reject (drift) |

Process note: the first PDP read ran in the Telegram tab (host web.telegram.org, all fields empty). The `location.host` guard caught it, and the read was redone after `browser_tabs select 0` (memory pw-select-amazon-tab-first). Stamped in dd-rejected.json. Nothing was pushed, so there is no IndexNow ping.
