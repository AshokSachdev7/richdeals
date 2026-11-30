# TELEGRAM-DEAL-MONITOR tick: 2026-11-30v (about 22:05 IST)

**Result:** **0 new deals, 0 reprices.** No batch was pushed, so no IndexNow ping was needed.

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. Playwright was healthy, so the `t.me/s` fallback was not needed.
- One `browser_evaluate` read the sidebar for all groups. A re-read at about 22:05 IST showed no new posts.

| Link | Group / post | Resolved | Status |
|---|---|---|---|
| `amzn.to/4jj7rA2` | CoolzTricks 21:11, "boAt SmartRing at 1699" | B0D8HX18VF (source tag `al12m17-21` stripped) | **Rejected**: no buy box |
| `link.amazon/B06f3IVkt` | Dealzone 21:12, "24" | B0GZK49LQQ (source tag `glitzdeal05-21` stripped) | Duplicate of #18041, unchanged |
| `amzn.to/4zUrjjc` | Dealdost 17:53, "Premium Anjeer 1KG at 420" | B0HM8FL6W9 (source tag `7383-21` stripped) | Skip: grocery |
| SB Loots 21:42 perfumes | `myntr.it` | n/a | Skip: category page |
| ONLINE SHOPPING DEALS 21:25 Sugar Free Gold | n/a | n/a | Skip: FMCG |
| INDIAN CHEAP DEALS | `B0gERU1zc` | n/a | Already in the seen list |
| Rogerkart 19:31 boAt Rockerz | n/a | n/a | Already #18037 |
| Hidden Loot (Swiggy), IFS Tips (Instamart), OMG (credit card) | n/a | n/a | Skip: promo / pincode loot / card offer |
| NonStopDeals | n/a | n/a | Stale (last post Oct 5) |

## PDP verification

Amazon PDPs were read through a same-origin fetch in logged-in tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- M.R.P.: the `#centerCol` M.R.P. line
- stock: `#availability` plus add-to-cart

| ID | Product | Post | PDP | M.R.P. | Stock | Verdict |
|---|---|---|---|---|---|---|
| B0D8HX18VF | boAt SmartRing Active, Rose Gold, size 12 | ₹1,699 | none | n/a | No core price, no add-to-cart | **Rejected**: buy box gone, loot ended. Also 2.6★ (823 ratings) |
| B0GZK49LQQ | Self-adhesive transparent wall hooks, pack of 10 (#18041) | ₹24 | ₹24 | ₹99 | In stock | Duplicate, LIVE price matches. No reprice |
| B0HM8FL6W9 | MarwarBites Anjeer, 1 kg | ₹420 | ₹420 | ₹1,099 | In stock | Skip: grocery / dry fruit (GROCERY rule) |

## Seen list

`data/tg-multi-seen.json` gained 8 entries (3 shortlinks as full URL and code, plus ASINs; 1 ASIN was already present). It now holds 6,256 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | No batch, no ping |
| Sitemap / `llms.txt` | Unchanged; nothing new to carry |

## CEO audit (about 22:05 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.17s, `/offers` 0.07s, `/blog` 0.60s, `/sitemap.xml` 0.08s, `/feed.xml` 0.09s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW | 17,430 / 473 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18053 (IFS 11-30k), 37 min old | OK |
| Broadcast cursor | 18053 = DB max | OK, self-healed |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST), 11-23 to 11-30: 2, 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector flapping (5 of 94 in 11-30k) | Carried |
