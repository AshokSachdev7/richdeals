# DesiDime 2026-12-08b (~02:45 IST)

**Result: 0 pushed. 1 fresh candidate, rejected for price drift.**

- **Stage 1:** 19 cards, all from `/new`. The homepage fetch returned only 5,108 bytes with 0 cards (a transient block). A re-fetch straight afterwards returned 200 / 383 KB, so it was a one-off. Homepage cards largely overlap `/new`, and the next tick picks them up.
- **Counts:** 5 cards resolved to a product, 2 already in the DB (Woodland shoes, Google 45W charger), 2 rejected within the last 24 hours, 1 fresh.

| Item | Store | Card | Verified | Outcome |
|---|---|---|---|---|
| action COOL-1001 men's slip-on clogs (SNDHAKRABWXQEXFG) | Flipkart | ₹261 | In-tab ld+json **₹290** InStock, MRP ₹2,899 | Rejected: the card price is gone (curl's drift flag was correct). Added to `dd-rejected.json`. IFS 12-08a had no price match for the same card either |

No push, so no IndexNow ping.

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints | 6/6 200 |
| LIVE / PENDING / EXPIRED | 17,944 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Newest deal | #18578, 5 min |
| Posts | 533, 0 coverless, 0 without SEO fields. 12-08 IST = 2 |
| tg-broadcast cursor | 18577 against DB max 18578, catching up |
| Unpushed commits | 0 before this report |
