# DesiDime 2026-12-15b (~17:15 IST)

**Result: 3 new deals pushed LIVE (bulk 201, count 3). IndexNow returned HTTP 200 for 6 urls.**

(The 12-15 ~15:00 pass is in `batch-2026-12-15.md`: 1 pushed.)

## Pipeline
- **Stage 1:** 36 discovered, 16 product-resolved, 3 already in the DB, 12 fresh.

## Pushed (3)
| Item | Price / M.R.P. | Verified by |
|---|---|---|
| Nasher Miles Singapore 28" check-in trolley (B0CJFX75Q6) | ₹3,562 / ₹17,995 | PDP + ATC, 4.2★ (153) |
| Thomson Kitchen Master juicer-mixer-grinder, 5 jars (Flipkart MIXHMZ3ZXVZHKPYG) | ₹1,832 / ₹7,999 | in-tab ld+json InStock, 4.1★ (14) |
| Plum BodyLovin' lotion trio 3×15 ml (Flipkart MSCHPQDV7PCVZPTR) | ₹99 / ₹249 | in-tab ld+json InStock, 4.3★ (828) |

## Rejected (24h skip, keyed by productId)
- **Drift:**
  - Honeywell air purifier B0DF7B9H74: ₹9,383 vs ₹8,143.
  - Home Centre Lotus ottoman B0GVF97BGG: ₹1,999 vs ₹1,699.
  - Hot Wheels Batmobile B0H7CMWLPQ: ₹750 vs ₹179.
- **Bank-card prices, resurfaced:** Lava Bold N4 Pro, Lenovo Tab Plus Gen 2, Itel Zeno 300.
- **Not eligible:** Bigbasket granite kadai (no ld+json), Ajio winter travel edit (hub), JioMart Himalaya toothpaste (FMCG).

## Fix
`data/dd-rejected.json` is keyed by **productId**, but the 12-12 and 12-15a hand-rejects were keyed by the DesiDime deal id, so the phones resurfaced. I removed the wrong keys and re-stamped them by productId. Memory `dd-rejected-mixed-formats` is updated.

## CEO audit
- LIVE is 18,158 (+3).
- Null price/image 0/0.
- 12-15 has 2 posts, with the 3rd due at 18:30.
