# Telegram deal monitor, 31 Dec 2026 (h), 11:03 IST tick

**Result: 4 new deals live.** 14 new messages, 15 links.

- 12 of 13 groups read at 11:08 IST; Deal Dibba is not in the sidebar.
- Published from messages 222518 (with a ₹294 clip coupon, in the coupon note), 7849, 7850, 321111.
- Skipped: 321110 (Flipkart container ₹195, piece count not confirmed), 222516 (B08WJ2GXC9 unavailable), 222515 and 321112 (Rare Rabbit search pages), 321114 (duplicate of 222519).

| Deal | Title | Product id | Price | MRP |
|---|---|---|---|---|
| #20722 | Amazon Brand Solimo Stainless Steel Lunch Box Set of 7 at ₹929 (51% Off) – Amazon | B0CYH5SKWD | ₹929 | ₹1899 |
| #20723 | HomeWiz Cast Iron Dosa Tawa 30 cm with Oil Dispenser at ₹799 (77% Off) – Amazon | B0H3F1MRLB | ₹799 | ₹3499 |
| #20724 | Maybelline New York Sunkisser Highlighter + Blush, 11 Electric Bronze at ₹272 (61% Off) – Amazon | B0CWRZ74S7 | ₹272 | ₹699 |
| #20725 | Havells Cozio Nuo 800 W Quartz Room Heater at ₹990 (53% Off) – Amazon | B0FMX9HGPL | ₹990 | ₹2099 |

## Re-verified rows already in the DB (shared with the other 11:xx tick)

- Unchanged: #13726 ₹131, #12119 ₹3099, #20310 ₹2799, #4027 ₹449.
- Repriced: #10105 99 → 149, #994 139 → 137, #15804 599 → 699. A PriceHistory row was written for each.
- Expired: #16255 (B0HBBGVCR5), page says "Currently unavailable" with no other sellers.
- All four edited pages show the new state on the bare URL after the nginx purge (4/4).

## Pings

- 14 new deals, shared IFS + Telegram push: IndexNow 200 (17 URLs), Bing 200 (14).
- 4 edited deals: IndexNow 200 (7 URLs), Bing 200 (4).

## CEO audit (11:45 IST)

- Live 19,762, expired 813, pending 0, null price 0, null image 0.
- Deals today 149, posts today 2, posts without cover 0, without SEO fields 0.
- Broadcast cursor 20716 vs max id 20725: the broadcaster was still working through the new batch.

No code change, no deploy.
