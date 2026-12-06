# DesiDime 2026-12-06b (~18:50 IST)

**Result: 2 new LIVE deals (#18450, #18451), 4 rejected for drift (confirmed in-tab), 1 rejected for no ld+json. IndexNow HTTP 200 for 5 URLs.**

## Stage 1 (`ingest-desidime.mjs`)

- 34 cards found; 17 dropped as junk, other-store or hub posts.
- 12 resolved to a product.
- 3 were already in the DB: Bosch 503L, Bosch 335L, and Kuber blanket cover (#18407 from IFS 12-06a).
- 2 were rejects from the last 24 hours.
- **7 fresh.** Stage 1's curl ld+json marked 3 Flipkart items as price drift. Curl reads of Flipkart are unreliable, so every Flipkart item was re-read in the tab.

## In-tab verification

| Store | Item | Card | Live | Outcome |
|---|---|---|---|---|
| Amazon | Secret Temptation Romance deodorant 225ml (B08THLDQLW) | ₹119 | ₹119 (M.R.P. ₹315), add-to-cart | **LIVE** |
| Flipkart | EVM EnSonic wireless headphone (ACCHHN3PCGZ6JMFS) | ₹679 | ₹679 (MRP ₹3,999), InStock, visible | **LIVE** |
| Amazon | Whirlpool 235L 2-star frost-free fridge (B0GHMQSFB8) | ₹22,240 | ₹25,990 | Rejected (the card looks like a post-bank-offer price) |
| Flipkart | Samsung M47 5G 128GB (MOBHQBDFHGPMNZ2X) | ₹27,715 | ₹32,848 | Rejected |
| Flipkart | Motorola GlideBot robot cleaner (VCLHNT4UTAY67EVY) | ₹12,999 | ₹14,499 | Rejected |
| Flipkart | Motorola GlideBot Plus (VCLHNT4UNSSKQGUE) | ₹15,699 | ₹17,499 | Rejected |
| JioMart | Gillette Blue after-shave 100ml | ₹186 | No ld+json | Rejected (cannot verify) |

- The bulk push answered 201 with count 2. Both rows are LIVE and both images returned 200.
- The EVM affiliate link uses the canonical `/p/itm…?pid=…&affid=djhackraj` path.
- All 5 reject keys were set to Date.now() in `dd-rejected.json` so they skip for 24 hours. 4 of them were already set by stage 1.

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints plus a new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,819 / 0 / 482 |
| LIVE null price / null image | 0 / 0 |
| Broadcast cursor vs DB max | 18449 vs 18451 |
| Unpushed commits | 0 before this report |
