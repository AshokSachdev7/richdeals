# TELEGRAM-DEAL-MONITOR tick: 2026-12-02l (about 12:05 IST)

**Result:** **1 new deal pushed LIVE** (#18274, Bata men's casual boots). Bulk push returned 201 with count 1 (created). IndexNow: **HTTP 200** (4 URLs).

## Sidebar triage (13 groups, one `browser_evaluate` over `.chat-list`)

| Group | Newest post | Action |
|---|---|---|
| Rogerkart | Bata men's casual boots (Amazon /dp/) | **Pushed #18274** |
| CoolzTricks | Oats | Skip: grocery |
| SB Loots | Parachute oil | Skip: low-ticket FMCG |
| Hidden Loot | Flipkart SuperCoins | Skip: not a product |
| Dealzone | Nike "upto N%" | Skip: category post |
| INDIAN CHEAP DEALS | RR geyser | Skip: dup #11191 |
| Dealdost | Loot roundup | Skip: multi-product |
| IFS Tips | Loot roundup | Skip: multi-product |
| OMG | Credit card offer | Skip: not a product |
| NonStopDeals | (no new post) | Quiet |
| Loot Deals 24x7 | (no new post) | Quiet |
| Deal Dibba | (no new post) | Quiet |

## Pushed

| # | Deal | ID | Price | MRP (off) |
|---|---|---|---|---|
| 1 | [Bata Men's Casual Boots (Brown)](https://richdeals.in/bata-men-casual-boots-brown-b0gdtv8655) B0GDTV8655 | #18274 | ₹664 | ₹699 (5%) |

- Price read on the Amazon product page in the logged-in Playwright tab (size 8 UK selected): `.a-price-whole` = card price, add-to-cart present.
- Image `m.media-amazon.com` hiRes. Affiliate `tag=ashoksachdev-21` on `/dp/ASIN`.
- Dedup: 0 DB rows by productId, affiliateUrl or slug containing the ASIN. Not in `tg-multi-seen.json` (now added, 6,371 entries).
- Read back: 1 LIVE row, ₹664, prod page 200.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (1 slug + 3 hub URLs): **HTTP 200 for 4 urls** |
| Sitemap | ISR, at most 30 min stale. Not a top-100 pin, so `noindex,follow` and out of the deals sitemap by design |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit (about 12:07 IST)

See `reports/sitemon-2026-12-02l.md`: all OK, 0 rot. Newest deal #18274 vs broadcast cursor 18273 (just pushed; external cron picks it up next run).
