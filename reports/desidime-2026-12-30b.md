# DesiDime ingest, 30 Dec 2026 (b)

Sweep finished 02:32 IST. 1 new deal live.

`https://www.desidime.com/new` returned 0 cards (5,132 bytes, probably a failed fetch, cause unknown), so only the 14 homepage cards were seen, against 31 in the previous run. 9 were junk or other-store cards, 3 resolved to a product, 1 of those was already in the DB.

## Published

| Deal | Store | Price | MRP | Check |
|---|---|---|---|---|
| [LG 43-inch Nano 4K TV 43NU870BPLA](https://richdeals.in/lg-ai-43-inch-nano-4k-ultra-hd-smart-webos-led-tv-43nu870bpla-b0gtz9tsdj) | Amazon | ₹32,999 | ₹45,990 | live PDP, Add to Cart, ₹750 coupon noted |

The card said ₹26,949, which the PDP does not show. We published the PDP price.

Page check 1/1 OK. IndexNow 200 (4 URLs), Bing 200 (1).

## Already live

- #20424 LG 22U401A monitor: DB ₹6,499/15,000 matches the live PDP. The card's ₹6,125 was not found, so no reprice.

## Not published

- Flipkart MOBHQZVXKQGYH5HZ (Ai Pulse 2 FE 64 GB, card ₹8,074): script price check failed, needs a browser read. Carried over.
- OAKTER BLDC fan and Samsung 458 L fridge: redirect did not resolve to a product page.
- Flipkart, Croma and Myntra items carried over from earlier runs were not read in this run.

## CEO audit

From the 02:51 IST check, taken before this push: 7 endpoints 200, 19,475 LIVE, 0 PENDING_REVIEW, 0 null price or image, 1 post today, 0 posts without cover or SEO fields, 0 unpushed commits. Details in `sitemon-2026-12-30c.md`.
