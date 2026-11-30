# TELEGRAM-DEAL-MONITOR tick: 2026-11-30x (about 23:50 IST)

**Result:** **2 new deals LIVE** (#18060 MILTON Pacific 1000 set of 6, #18061 BOLDFIT colorblock jacket). The push returned HTTP 201 with count 2, both `created:true`. **0 reprices.** IndexNow returned **HTTP 200 for 5 urls** (2 slugs plus 3 hubs).

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. Playwright was healthy, so the `t.me/s` fallback was not needed.
- One `browser_evaluate` read the sidebar for all 13 groups.

| Link | Group / post | Resolved | Status |
|---|---|---|---|
| `amazn.lt/cru5vlWV` | SB Loots 23:37, MILTON Pacific 1000 bottles | B07D9GVS1Q | **New** #18060 |
| `amzn.to/3VlK4xU` | CoolzTricks 23:33, Giordano women's watch | B07Y699S27 | **Rejected**: no buy box |
| `fkrt.cc/zDmvokM` | Dealdost 23:19, Boldfit jacket at ₹499 | Flipkart JCKHPHPXQGYG2F4S (`itm7b2452be0ee26`) | **New** #18061 |
| ONLINE SHOPPING DEALS 23:07 BeastLife whey | n/a | n/a | Skip: supplement / FMCG, no link |
| RichDeals | Our own broadcast | n/a | Ignore |
| Dealzone wall hooks | n/a | n/a | Duplicate of #18041, unchanged |
| Rogerkart boAt Rockerz | n/a | n/a | Already #18037 |
| INDIAN CHEAP DEALS | `B0gERU1zc` | n/a | Already in the seen list |
| Hidden Loot, IFS Tips, OMG | n/a | n/a | Skip: promo / pincode loot / card offer |
| NonStopDeals | n/a | n/a | Stale (last post Oct 5) |

## Product page verification

- Amazon: same-origin fetch in logged-in tab 1.
  - price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
  - M.R.P.: the `#centerCol` M.R.P. line
  - stock: `#availability` plus add-to-cart
  - image: `#landingImage[data-old-hires]`
- Flipkart: ld+json `Product.offers` in tab 2 (curl gets a 403 reCAPTCHA).

| ID | Product | Post | Product page | M.R.P. | Off | Verdict |
|---|---|---|---|---|---|---|
| B07D9GVS1Q | MILTON Pacific 1000 PET bottles, 1 L, set of 6, Purple | ₹199 | ₹199 | ₹270 | 26% | **New** #18060. In stock, 4.2★ (13,009) |
| JCKHPHPXQGYG2F4S | BOLDFIT full-sleeve colorblock men's sports jacket, White Red | ₹499 | ₹499 (ld+json, InStock) | ₹1,599 | 69% | **New** #18061. 4.1★ (1,424). "Buy at ₹474" is a bank-card price and is not used |
| B07Y699S27 | Giordano GD-2055-BB women's watch | n/a | none | n/a | n/a | **Rejected**: no core price, no add-to-cart, `#availability` holds only a script blob |

## Dedup and copy check

- All 3 ids were checked against the seen list and the prod DB before verification: 0 matches.
- Titles and descriptions are original. Images come from the marketplace CDNs (`m.media-amazon.com`, `rukmini1.flixcart.com`); the dry run returned HEAD 200 for both. The ₹ guard passed.
- Links:
  - Amazon: `/dp/B07D9GVS1Q?tag=ashoksachdev-21`
  - Flipkart: `/p/itm7b2452be0ee26?pid=JCKHPHPXQGYG2F4S&affid=djhackraj`

## Seen list

`data/tg-multi-seen.json` gained 9 entries (3 shortlinks as full URL and code, plus 3 ids). It now holds 6,270 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 5 urls` |
| Prod pages | Both slugs return 200 |
| Sitemap | ISR (30 min). New rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the deals immediately |

## CEO audit (about 23:50 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.21s, `/offers` 0.08s, `/blog` 0.56s, `/sitemap.xml` 0.08s, `/feed.xml` 0.10s, `/api/deals` 0.12s, all 200 | OK |
| LIVE / PENDING_REVIEW | 17,438 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18061 (this tick) | OK |
| Broadcast cursor | 18061 = DB max | OK. The external cron has already picked up this batch |
| Posts | 517 total, 0 coverless, 0 SEO-less. 11-24 to 11-30 (IST): 2 per day except 11-26 = 0. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- The IFS redirector is dead or flapping (0 of 90 in 11-30l). The thumb-id fallback covers part of it.
