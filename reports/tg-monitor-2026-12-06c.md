# TG monitor 2026-12-06c (~16:20 IST): SB Loots backlog backfill

Report 12-06b noted a blind spot in SB Loots. Here is the fix: after a reload, Telegram restores the last-read scroll position. Setting `.MessageList` scrollTop = scrollHeight in a loop, about 40 times at 900 ms, walked the chat forward from 12-05 at 08:35 PM to today at 03:42 PM.

That loop collected 89 single-link posts. I resolved 33 that were not category or "Upto X%" hub links.

## New LIVE: 14 (#18387 to #18400)

| Store | Product | Price | MRP | Off |
|---|---|---|---|---|
| Amazon | Rajasthani Padharo welcome wall sign | ₹99 | ₹499 | 80% |
| Amazon | Bosch 187 L 3-star single-door fridge | ₹16,990 | ₹27,390 | 38% |
| Amazon | Wild Stone 30ml perfume, pack of 3 | ₹392 | ₹747 | 48% |
| Amazon | SJeware ankle socks, 5 pairs | ₹112 | ₹499 | 78% |
| Amazon | Vedhira A2 Gir cow ghee 250ml | ₹349 | ₹999 | 65% |
| Amazon | Celest lemon iced tea 800g | ₹175 | ₹350 | 50% |
| Amazon | Glen 4-burner glass gas stove | ₹10,721 | ₹22,995 | 53% |
| Myntra | Blue Heaven Love Edit perfumes, 2 x 20ml | ₹263 | ₹599 | 56% |
| Myntra | Domestica 4-in-1 car handheld vacuum | ₹1,884 | ₹5,999 | 69% |
| Myntra | Teakwood Concentrix trolley bags, set of 3 (96L) | ₹3,099 | ₹29,999 | 90% |
| Myntra | BoroPlus FromMaa baby massage oil 500ml | ₹145 | ₹580 | 75% |
| Flipkart | Wagh Bakri Premium Assam leaf tea | ₹489 | ₹620 | 21% |
| Flipkart | BRUTON running shoes (men) | ₹133 | ₹1,299 | 90% |
| Flipkart | Dabur Almond shampoo | ₹209 | ₹699 | 70% |

How each store was verified:

- **Amazon:** read in the logged-in tab with `#corePriceDisplay`, add-to-cart present, MRP from the M.R.P. line.
- **Myntra:** ld+json InStock, and the MRP is the `mrp` field tied to the product id.
- **Flipkart:** in-tab fetch. The ld+json price shows as visible ₹ text, the MRP is read beside it, and the canonical `/p/itm…` path was taken from the page for `affid`.

All 14 images returned 200. The bulk push answered 201 and all 14 rows are LIVE.

## Reposts

**Repriced, with PriceHistory rows:**
- #14977 Garnier masks ₹494 → ₹460
- #11173 Crompton Ameo ₹1,899 → ₹2,049
- #15041 Del Monte syrup ₹229 → ₹225 (per-100g figure now ₹18.75)
- #14565 Nyle shampoo ₹378 → ₹479
- #5177 Bosch 503L ₹86,999 → ₹89,990

**Same price, PriceHistory row only:** #13763 Visio TV, #17985 Ant Esports strip, and #13381 Parachute lotion (₹220 vs ₹221).

**Not touched:**
- #17139 Saffola honey: no add-to-cart button.
- #4875 Myntra 21542900: no ld+json, likely sold out. The SITEMON tick should recheck it.

## Rejected

- No add-to-cart: NIVEA Soft 100ml, ACV moringa tablets, laundry pods.
- Weak deals: Cocosutra (0% off) and cotton buds (16% off ₹130).
- Not single products: Wicked Gud noodles resolves to `/s?` with multiple ASINs, and the Saffola link is a category coupon.
- 3 seen-only ASINs that had been rejected before.

## Freshness

- IndexNow: **HTTP 200 for 22 URLs** (19 slugs plus the sitemap and hub pages).
- Seen list: 25 ids added, 6,467 total.

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints plus 2 new deal pages | 8/8 200 |
| LIVE / PENDING / EXPIRED | 17,770 / 0 / 480 |
| LIVE null price / null image | 0 / 0 |
| Broadcast cursor vs DB max | 18386 vs 18400. The external cron will pick up the gap |
| Unpushed commits | 0 before this report |
