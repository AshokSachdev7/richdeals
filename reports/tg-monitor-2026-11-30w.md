# TELEGRAM-DEAL-MONITOR tick: 2026-11-30w (about 22:45 IST)

**Result:** **0 new deals, 0 reprices.** No batch was pushed, so no IndexNow ping was needed.

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. Playwright was healthy, so the `t.me/s` fallback was not needed.
- One `browser_evaluate` read the sidebar for all 13 groups.

| Link | Group / post | Resolved | Status |
|---|---|---|---|
| `amzn.to/4jl3ydX` | CoolzTricks 21:48, "559 :" | B00NAS2Q5Q (source tag `al12m17-21` stripped) | **Rejected**: no buy box (see below) |
| `amzn.to/4f5O1xi` | CoolzTricks 22:13, "Boat & Noise Neckband & Earbuds Starts at 789" | Amazon `/s?i=electronics…p_89:Noise%257CboAt` | Skip: search page, multi-product |
| `myntr.it/XFaxJwN` | SB Loots 22:37, "Paragon Footwear – Upto 79% OFF" | n/a | Skip: category / sale page |
| `bitli.in` | Dealdost 22:09, Nykaa loot (Dove hair mask, L'Oreal serum) | n/a | Skip: cosmetics, multi-product |
| RichDeals 22:34 | Our own Samsonite broadcast | n/a | Ignore |
| Dealzone 21:12 wall hooks | n/a | n/a | Duplicate of #18041, unchanged since 11-30v |
| ONLINE SHOPPING DEALS 21:25 Sugar Free Gold | n/a | n/a | Skip: FMCG |
| INDIAN CHEAP DEALS | `B0gERU1zc` | n/a | Already in the seen list |
| Rogerkart 19:31 boAt Rockerz | n/a | n/a | Already #18037 |
| CoolzTricks 21:11 boAt SmartRing | n/a | n/a | Rejected in 11-30v (no buy box) |
| Hidden Loot (Swiggy), IFS Tips (Instamart), OMG (credit card) | n/a | n/a | Skip: promo / pincode loot / card offer |
| NonStopDeals | n/a | n/a | Stale (last post Oct 5) |

## PDP verification

The Amazon PDP was read through a same-origin fetch in logged-in tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- M.R.P.: the `#centerCol` M.R.P. line
- stock: `#availability` plus add-to-cart

| ID | Product | Post | PDP | M.R.P. | Stock | Verdict |
|---|---|---|---|---|---|---|
| B00NAS2Q5Q | MILTON Crisp Deluxe inner stainless steel casserole, set of 3, Orange | ₹559 | none | none | No core price, no add-to-cart. `#availability` holds only a script blob | **Rejected**: no buy box. Same verdict as desidime 11-30l about 30 minutes earlier |

## Seen list

`data/tg-multi-seen.json` gained 5 entries (2 shortlinks as full URL and code, plus ASIN B00NAS2Q5Q). It now holds 6,261 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | No batch, no ping |
| Sitemap / `llms.txt` | Unchanged; nothing new to carry |

## CEO audit (about 22:45 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.17s, `/offers` 0.12s, `/blog` 0.48s, `/sitemap.xml` 0.08s, `/feed.xml` 0.11s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW | 17,435 / 473 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18058 (desidime 11-30l), 14 min old | OK |
| Broadcast cursor | 18058 = DB max | OK, self-healed |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST), 11-23 to 11-30: 2, 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector flapping (5 of 94 in 11-30k) | Carried |
