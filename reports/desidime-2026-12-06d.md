# DesiDime 2026-12-06d (~22:50 IST)

**Result: 1 new LIVE deal (#18474), 4 rejected. IndexNow HTTP 200 for 4 URLs.**

## Stage 1

- 34 cards found; 14 resolved to a product.
- 3 were already in the DB.
- 6 were rejects from the last 24 hours (the earlier Whirlpool, Hamaramall and Digihaat items).
- **5 fresh.**

| Store | Item | Card | Outcome |
|---|---|---|---|
| Flipkart | Crimson Knot rubber-wood analog wall clock, 24 cm (WCKFDZT7PFYGSKBH) | ₹137 | **LIVE #18474.** In-tab ld+json ₹137 InStock, visible ₹137, MRP ₹1,199 (89%) |
| Croma | Sony Bravia 7II 55" 4K | ₹2,11,990 | Rejected: no ld+json, so it cannot be verified |
| Flipkart | Logitech B175 mouse via Flipkart Minutes | ₹6 | Rejected: a Minutes-only loot price |
| Hamaramall | Ganesha Chalisa book, silicone kitchen brush | ₹159, ₹165 | Rejected: no ld+json |

The bulk push answered 201 with count 1. The row is LIVE and has an image. The 4 reject keys were set in `dd-rejected.json`.

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints plus the new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,840 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Broadcast cursor vs DB max | 18473 vs 18474 |
| Unpushed commits | 0 before this report |
