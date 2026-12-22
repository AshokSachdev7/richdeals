# DesiDime 2026-12-23a (~00:50 IST)

**Result: 3 pushed LIVE (201 count 3 []). DONE: IndexNow -> HTTP 200 for 6 urls. All 3 pages return 200.**

Stage 1 found 36 cards: 11 resolved to products, 2 were already in the DB, 1 was rejected within the last 24h, and 8 were fresh.

| Item | DesiDime price | Verified | Outcome |
|---|---|---|---|
| Logitech M240 silent BT mouse (B0C5324NW4) | ₹995 | PDP ₹995 / ₹1,595 (DesiDime said M.R.P. ₹2,199; the PDP M.R.P. is used), 4.3 from 2,589 | **pushed** |
| Logitech M221 silent wireless mouse (B01M72LILF) | ₹795 | PDP ₹795 / ₹1,295, 4.3 from 43,831 | **pushed** |
| Toy Imagine hanging TT trainer (B0D4Z3FXKC) | ₹339 | PDP ₹339 / ₹499, 3.8 from 1,546 | **pushed**; the IFS 23a thumb had missed this one |
| CELLO beer mugs x2 (B0C6F9964Y) | ₹148 | PDP ₹229 | reject |
| Tukzer laptop stand (B09KLJWM44) | ₹164 | no buy box | reject |
| POCO M8 Power 5G (FK) | ₹19,949 | ld+json ₹21,999; the rendered first-price regex read ₹14,999, so the readings disagree (likely a widget) | **skip: ambiguous**, not pushed |
| Simply Serve 36-pc melamine (FK) | ₹1,251 | stage-1 ld+json ₹1,251, rendered ₹1,211 | skip: two readings 40 apart, so it is not verified |
| Foot mask | | | skip (personal care) |

The skips are stamped in dd-rejected.json. Fix-forward: the FK rendered-price regex takes the first %/MRP/₹ triple on the page, which can be a recommendation widget. Anchor it to the title block in a future ingest.
