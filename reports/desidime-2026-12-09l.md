# DesiDime 2026-12-09l (~23:00 IST)

**Result: 1 new deal pushed LIVE (bulk 201, count 1). IndexNow returned HTTP 200 for 4 urls.**

## Stage 1

- 35 cards discovered; 24 were junk or other-store.
- 10 resolved to a product. 1 was already in the DB (Clapbox), and 5 were rejected within the last 24h.
- **Script skips:** SONY PS5 disc drive (out of stock) and GIR wheat flour (Digihaat; no ld+json; grocery).

## Pushed (1)

| Store | Item | Price / M.R.P. | How verified |
|---|---|---|---|
| Amazon | CADLEC CurveFlow 60cm BLDC filterless chimney (B0G46R7RZG) | **₹9,299** / ₹25,999 (64%) | PDP, add-to-cart present, 4.4★ from 197 ratings |

DesiDime listed ₹7,469, which is the post-coupon price. The PDP shows a clip coupon badge, but its amount does not read on the fetched page (memory channel-price-is-post-coupon). The deal was pushed at the verified ₹9,299 with a `couponNote` telling the buyer to tick the coupon, not at the unverifiable lower price.

## Rejected

- **BoroPlus Soft Light cream (B0CMCW69WH) at ₹42:** min-buy-2 and low-ticket FMCG (also skipped in IFS 12-09l). Added to the dd-rejected 24h skip.

**Script:** `apps/api/_dd1209l-push.mjs`

## CEO audit

- LIVE count is 18,023.
- The new page returns 200.
- Prod is green per sitemon 12-09w.
