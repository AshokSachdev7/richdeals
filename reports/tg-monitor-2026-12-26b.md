# Telegram deal monitor 2026-12-26b (17:35 IST)

**50 new deals live, 10 rows repriced (one of them revived), 1 expired, IndexNow HTTP 200 (64 URLs).**

Follow-up to tick a: Playwright is back, so the groups tick a could not read were scanned in the logged-in Telegram tab.

## Coverage
- Read to their newest post: Dealzone, Rogerkart, ONLINE SHOPPING, CoolzTricks, IndiaFreeStuff, Dealdost, Hidden Loot.
- **Partly read:** SB Loots, 25 Dec 11:05 to 26 Dec 14:09. Its posts from 14:09 to 17:17 were NOT read.
- Not opened, dormant by sidebar date: OMG LOOTDEALS (11 Dec), INDIAN CHEAP DEALS (29 Nov), NonStopDeals (5 Oct), Loot Deals 24x7 (Nov 2023).
- Deal Dibba is not in the sidebar; its public preview is newest 19 Dec.

Scan: 181 recent posts, 38 multi-link, 19 already seen, 124 candidates.

## New (ids 19412-19461)
| Store | Count | Examples |
|---|---|---|
| Amazon | 37 | Acer 50" QLED ₹27,499, Ecovacs Winbot ₹18,999, boAt Prime 513 ₹1,699, Hikoki 18V drill ₹6,167 |
| Myntra (InRDeals) | 8 | Sebamed lotion ₹495, Khadims wedges ₹373, Dubstep speaker ₹899 |
| Flipkart | 4 | Polycab Etira fan ₹1,513, Polycab exhaust fan ₹788 |
| Ajio (Cuelinks) | 1 | AVAASA striped backpack ₹390 |

Price and stock were read on the merchant page for every row. The MRP was left out where it was unread or put the discount at 80% or more.
Coupons are noted separately and not counted in the price.

## Repriced (PriceHistory row written, copy updated)
| id | Old | New |
|---|---|---|
| 12060 | ₹459 | ₹397 |
| 14592 | ₹136 | ₹139 |
| 17699 | ₹4,597 | ₹4,399 |
| 13506 | ₹528 | ₹459 |
| 1816 | ₹549 | ₹528 |
| 10074 | ₹426 | ₹473 |
| 1734 | ₹299 | ₹199 |
| 4873 | ₹8,499 | ₹7,999 |
| 19365 | ₹278 | ₹467.46 (page now sells a set of 2, title updated) |
| 1489 iPhone 16 | ₹76,990, EXPIRED | ₹71,999, LIVE again |

- 19358 Amazon Basics fan: unavailable on Amazon, set to EXPIRED.
- 1816 and 4873: old coupon text removed, no coupon on the page now.

## Skipped
- Grocery, out of stock, or live price far above the channel price.
- Casio LA-20WH: page data says ₹463, channel says about ₹1K, main price not seen.
- TRIGGR Nemesis: real Flipkart item id not found.

## Audit
- All 61 touched pages return 200. LIVE 18,808. Null price 0, null image 0, PENDING_REVIEW 0, coverless posts 0.
- Posts today (IST): 2. The 7 checked endpoints return 200. Unpushed commits 0.
- Broadcast: cursor 19391 at 17:24, so 70 deals were still queued.
- The local DB tunnel had dropped; restarted.
