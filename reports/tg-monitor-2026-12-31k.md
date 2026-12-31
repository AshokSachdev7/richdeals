# Telegram deal monitor, 31 Dec 2026 (k), 14:03 IST tick

**Result: 6 new deals live.** 12 of 13 groups read; Deal Dibba is not in the sidebar.

- 15 new message ids since the last scan (one empty); 9 groups had nothing new.
- Cross-posts of the same product in two groups: 4.
- Rejected: ETHHUCNPSJP4BZGH (out of stock), ACCG42SG53N8PYYQ (already rejected).
- Skipped: B097364FZ6, a Rs 99 chilli oil (low-ticket grocery).

| Deal | Title | Store | Price | MRP |
|---|---|---|---|---|
| #20759 | Parachute Advansed Protein Shampoo with Coconut Milk & Rosemary, 650 ml | Amazon | 399 | 700 |
| #20760 | United Colors of Benetton Water Bottle Set, 3-in-1 Leakproof (2 L, 750 ml, 300 ml) | Amazon | 399 | 1899 |
| #20761 | Lenovo 15 (2026) Laptop, Core i5-13420H, 8 GB DDR5, 512 GB SSD, Windows 11 Home | Amazon | 61990 | 145899 |
| #20762 | Nautica Men Premium Slim Fit Pure Cotton Formal Shirt, White | Myntra | 782 | 2699 |
| #20763 | Nautica Slim Fit Checked Button-Down Collar Pure Cotton Casual Shirt, White | Myntra | 779 | 2599 |
| #20764 | Nautica Slim Fit Pure Cotton Casual Shirt, Short Sleeves, Blue | Myntra | 727 | 2599 |

The shampoo page also shows a 50% coupon; it is in the coupon note, not in the price. The Myntra shirts use InRDeals links.

## Re-verified rows already in the DB

- #13384 Ant Esports MK1200: 1,089 -> 1,169 (MRP 4,199, 72%), price history row written.
- #19239 RR Signature Vento Air exhaust fan: out of stock with no other sellers, set to EXPIRED. The page stays live with the banner.
- #19459: 194, unchanged and in stock.
- No blog post mentions the two edited deals.

## Pings

- New deals: IndexNow 200 (9 URLs), Bing 200 (6). Live page check 6/6.
- Edited rows: IndexNow 200 (5 URLs), Bing 200 (2). Page check after cache purge 2/2.

## CEO audit (14:37 IST)

- Live 19,799, expired 815, pending 0, null price 0, null image 0.
- Deals today 188, posts today 3, coverless 0, SEO-less 0.
- Broadcast cursor 20758 vs DB max 20764: the 6 new deals wait for the next broadcast run.
- C: 41 GB free, unpushed commits 0. Crons were not re-read here (11/11 at 13:54).

No code change, no deploy.
