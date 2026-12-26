# Telegram deal monitor 2026-12-26c (18:15 IST)

**8 new deals live, 1 repriced, 1 MRP filled, IndexNow HTTP 200, all 10 pages 200 with the right price.**

## Coverage
- Read to the newest post: SB Loots (17:59, which also closes tick b's 14:09-17:17 gap), Dealdost, CoolzTricks, Dealzone, ONLINE SHOPPING, Rogerkart, Hidden Loot, IndiaFreeStuff.
- Not opened, dormant by sidebar date: OMG LOOTDEALS, INDIAN CHEAP DEALS, NonStopDeals, Loot Deals 24x7. Deal Dibba is not in the sidebar.
- 159 recent posts: 117 already seen, 32 with zero or several links, 10 candidates. 11 more named products came out of the multi-link posts.

## New (ids 19462-19469)
| Store | Product | Price | MRP | Off |
|---|---|---|---|---|
| Amazon | Solimo 3-piece non-stick cookware set | ₹1,279 | ₹1,800 | 29% |
| Amazon | Sounce 45W USB-C charger for Samsung Galaxy | ₹599 | ₹1,999 | 70% |
| Amazon | Solimo hard anodised pressure cooker 3 L | ₹1,110 | ₹2,299 | 52% |
| Amazon | Streax Serum Shine shampoo 490 ml | ₹175 | ₹350 | 50% |
| Flipkart | Samsung Crystal 4K Vision AI 43-inch TV | ₹32,250 | ₹39,900 | 19% |
| Flipkart | TCL T6D 43-inch QLED TV | ₹29,990 | ₹48,990 | 39% |
| Flipkart | TCL T6D 65-inch QLED TV | ₹52,990 | ₹1,14,990 | 54% |
| Flipkart | Vaseline Deep Moisture lotion 725 ml | ₹374 | ₹1,070 | 65% |

Price and stock were read on the product page. Flipkart prices are the listed ones; the channel quoted lower prices after bank offers.

## Updated
- 3371 TCL T6D 55-inch: ₹41,990 to ₹35,499 (54% off), PriceHistory row written.
- 10449 Inalsa 10 L vacuum: price unchanged at ₹3,899, MRP ₹10,295 added.
- Already live with the correct price: 9789, 19404, 16911, 1505, 18885.

## Skipped
- Zandu honey (no add to cart), Saffola honey (no featured offer, row already EXPIRED).
- Category and search posts: Adidas, HRX, Being Human, T2F, Vero Moda/ONLY, backpacks.

## Found and fixed: paise in the title, not in the schema
`Deal.price` is an Int column, so ₹1,109.55 was stored as 1109 while the title kept the paise. Seven rows pushed or repriced today had this mismatch (19365, 19413, 19421, 19422, 19426, 19436, 19464). Text and price now use the same rounded rupee.
71 older live rows still show paise in their text. The gap is under ₹1 in the ones sampled, and some are per-unit rates, so they were not bulk-edited.

## Audit (18:09 IST)
- 7 endpoints 200, www redirects 301. LIVE 18,816, EXPIRED 503, PENDING 0, null price/image 0.
- Posts today 2 (rule met), 575 total, no cover or SEO gaps.
- Broadcast cursor 19431 of 19469, moving. DB tunnel task running. C: 42 GB free. 11 of 11 session crons present.
