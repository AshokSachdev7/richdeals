# TG monitor 2026-12-06a (~15:00 IST)

This is the first tick since the cron came back. The last one was 12-04n.

I read all chats in one sidebar call, then scraped deeper history in the open SB Loots chat (about 40 messages back). I resolved 21 shortlinks: 17 amazn.lt, 1 link.amazon, 1 fktr.in and 1 myntr.it.

## New LIVE: 8 (#18377 to #18384)

| # | Product | Price | MRP | Off | Store |
|---|---|---|---|---|---|
| 18377 | Arrow Men Business Suit Pants Set | ₹6,400 | ₹15,999 | 60% | Amazon |
| 18378 | LuvLap Baby Girls Sweatshirt & Pyjama Set | ₹272 | ₹999 | 73% | Amazon |
| 18379 | DiSano Elbow Pasta 1kg | ₹125 | ₹270 | 54% | Amazon |
| 18380 | DiSano Penne Pasta 1kg | ₹125 | ₹270 | 54% | Amazon |
| 18381 | Zebronics Silencio 100 Wireless Headphones | ₹2,299 | ₹4,999 | 54% | Amazon |
| 18382 | Boldfit Compact Gym Duffle Bag | ₹249 | ₹599 | 58% | Amazon |
| 18383 | Park Avenue Beer Shampoo 650ml | ₹225 | ₹550 | 59% | Amazon |
| 18384 | Bewakoof Men's Printed Pyjamas | ₹359 | ₹1,799 | 80% | Myntra (InRDeals) |

How these were verified:

- **Amazon:** read in the logged-in tab with `#corePriceDisplay`, and every one was in stock with an add-to-cart button. On pasta, Park Avenue and Lux, the `a-text-price` field showed the per-unit rate (₹12.50, ₹34.62, ₹131.80). I took MRP from the M.R.P. line instead.
- **Myntra:** read from the ld+json, which showed InStock at ₹359. The MRP of ₹1,799 comes from the page data.
- **Images:** all 8 returned 200 on a HEAD check. The bulk push answered 201 with count 8.

## Reposts of LIVE rows: re-verified

| # | ASIN | Change |
|---|---|---|
| 988 | B0DJBK21X7 acer mouse | ₹325 → ₹399 (73% off ₹1,499), copy rewritten, PriceHistory row written |
| 2475 | B0F1TYS7X9 Lifelong duffle | ₹299 → ₹249 (88% off ₹1,999), copy rewritten, PriceHistory row written |
| 18351 | B0F6NG7QD7 Lux Champion 5-pack | ₹629 → ₹659 (20% off ₹820), per-piece rate now ₹132, PriceHistory row written |
| 18322, 12558, 18320, 17841 | Just Herbs, BOXJOY, Solimo, DiSano Fusilli | Same price, PriceHistory row only |

## Rejected

- **Flipkart Baidyanath Chyawanprash 1kg (AYDH75DXCMK5ZNRF):** the ld+json says ₹175 but the page shows ₹249. The mismatch is too big to publish.
- **CAHOOT (amazn.lt/oetZw7YK):** resolves to `/s?` search, not a product.
- **Category and loot posts:** the Ajio, Myntra and Amazon brand-sale posts (Levi's, H&M, Mufti, PUMA and so on) and the 4 fkrt.co "Loot Fast" links are multi-product.

## Freshness

- IndexNow: **HTTP 200 for 14 URLs** (11 slugs plus the sitemap and hub pages).
- Sitemap: ISR, up to 30 minutes behind.
- llms.txt: rebuilt on every request (force-dynamic).
- Seen list: 12 ids added, 6,439 total.

## CEO audit

| Check | Value |
|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` and the new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,754 / 0 / 480 |
| LIVE null price / null image | 0 / 0 |
| Posts per IST day | 12-04 = 2, 12-05 = 0, 12-06 = 3. Coverless: 0 |
| Broadcast cursor vs DB max | 18376 vs 18384. The external cron picks up the gap, so this is not rot |
| Crons | 9/9 |
| Unpushed commits | 0 before this report |

I also fixed the rewriter (`_rp1206v3`): it now prefers the verified MRP, and its percent regex also matches "cut".
