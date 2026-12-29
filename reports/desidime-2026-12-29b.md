# DesiDime ingest, 2026-12-29b

Covers the 04:29 and 06:29 IST ticks on 29 December. **3 new deals live, 1 existing deal repriced, 1 MRP corrected.**

| Sweep (IST) | Cards | Resolved | Already in DB | Rejected <24 h | Fresh |
|---|---|---|---|---|---|
| 04:31 | 33 | 11 | 7 | 3 | 1 |
| 06:31 | 18 | 11 | 5 | 1 | 5 |

The remaining cards were junk, other-store or hub links with no product. In the 06:31 sweep the DesiDime home page returned 0 cards; all 18 came from `/new`.

## Published

| Deal | Product | Store | Price (Rs) |
|---|---|---|---|
| B0D988X95G | London Hills men's baggy jeans | Amazon | 662 (MRP 1,999) |
| B0FZHTFJGW | Ant Stinger 321 extension board | Amazon | 299 (no MRP shown: the listed one implies 80% off) |
| B0CQ8QH8XX | Tygatec 28 inch air hockey table | Amazon | 1,999 (MRP 4,999) |

## Repriced / corrected

| Deal | Product | Old (Rs) | New (Rs) |
|---|---|---|---|
| #11187 | Livguard inverter battery trolley | 1,299 | 1,399 (MRP 2,999) |
| #17475 | Okaya OPTT19060 160Ah battery | 13,990 (MRP 17,420) | 13,990 (MRP corrected to 15,999) |

## Not published

- B0HJBHVTPN iPhone 18 Pro Max: product page shows Rs 1,68,990, 6% off. The card price is after bank offers.
- B071XMM5T6 Nivia bag: product page shows Rs 749, card says 317. One left.
- Tata Simply Better sale and URBN Flux Qi2: cards point at a DesiDime hub, not a product.

## Verified

- Prices and stock read on the Amazon product pages at 06:59 IST. The 3 new pages passed at 07:08 IST, the 2 updated pages at 07:25 IST.
- All 5 pages were in the 07:29 IST ping: IndexNow 200, Bing 200.

## CEO audit (06:51 IST)

7 production endpoints 200. LIVE 19,407, PENDING 0, null price or image 0. No posts without cover or SEO fields. Posts today: 2 with #723. Broadcast cursor equal to DB max (20364, before these 3 deals). C: 43 GB free. No unpushed commits. All 11 crons present.
