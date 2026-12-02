# TELEGRAM-DEAL-MONITOR tick: 2026-12-03b (about 04:46 IST)

**Result:** **0 new deals.** 1 candidate came up and it was a dup of a LIVE row; the PDP price is unchanged, so no update was made. No IndexNow ping: nothing was pushed and nothing was repriced.

## Sidebar read

Playwright profile richDeals, `web.telegram.org/a/`, one `browser_evaluate` over `.chat-list .ListItem.Chat`. Groups from `data/tg-groups.json` (13).

| Group | Latest message | Outcome |
|---|---|---|
| RichDeals | Our own channel | Skip |
| SB Loots | Settings post | No deal |
| Dealzone | Loot post | Seen |
| CoolzTricks | Loot post | Seen |
| Rogerkart | Renee `myntr.in/LA6hpj` | Seen |
| ONLINE SHOPPING DEALS | PW rover (#18280) | Seen |
| Dealdost | `amzn.to/4srRtaJ` | Seen |
| Hidden Loot | 4× `fkrt.co` | Multi-product, skip |
| IFS Tips | Zepto | Skip (not a product) |
| OMG | Credit card | Skip |
| NonStopDeals | Oct 5 | Stale |
| Loot Deals 24x7, Deal Dibba | Not rendered in the sidebar | Inactive |
| **INDIAN CHEAP DEALS** | "RR Geyser 25 Litre Sale ₹ 5,749/-" `link.amazon/B0gERU1zc` | **Candidate** |

## Candidate

- `link.amazon/B0gERU1zc` was resolved with curl (Chrome UA) to `/dp/B0D8LH326T` (source tag `khushalsing07-21`). The shortlink code is not the ASIN.
- DB dedup hit: **#11191** `rr-signature-zello-25l-star-rated-storage-water-heater-glass-line-tank-8-bar-for-b0d8lh326t`, LIVE, ₹5,749 / MRP ₹13,500.
- Dup repost rule: the PDP was re-read in the logged-in Amazon tab:

| Field | PDP | DB |
|---|---|---|
| Price (`#corePriceDisplay .a-price-whole`) | ₹5,749 | ₹5,749 |
| MRP (`#centerCol`) | ₹13,500 | ₹13,500 |
| `#availability` | In stock | n/a |
| Add-to-cart | present | n/a |

The prices match, so no update was made and no PriceHistory row was added.

`B0gERU1zc` was added to `data/tg-multi-seen.json` (local only; 6,383 entries).

## Freshness

| Check | Result |
|---|---|
| IndexNow | Not pinged: 0 pushed, 0 repriced |
| Sitemap / `llms.txt` | No change |

## CEO audit (about 04:46 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.23s, `/offers` 0.09s, `/blog` 0.57s, `/sitemap.xml` 0.07s, `/feed.xml` 0.11s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,663 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18286 / 18286 (caught up) | OK |
| Posts | 521, 0 coverless, 0 seo-less. 11-30 = 2, 12-01 = 2, 12-02 = 2, 12-03 IST = 0 so far (the CONTENT-SEO slot is about 06:39 IST) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins with PriceHistory rows: 4 pins cross 7 days on 12-05, 82 more on 12-06.**
- IFS deal-ingest 12-03a is still owed.
- Only about 6 of 13 Telegram groups are active.
- IFS redirector flapping. The thumb-id fallback finds Amazon only.
- #2012: broken Flipkart URL (un-pinned, noindex).
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
