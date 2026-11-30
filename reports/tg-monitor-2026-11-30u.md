# TELEGRAM-DEAL-MONITOR tick: 2026-11-30u (about 21:10 IST)

**Result:** **3 new deals LIVE** (#18044 to #18046, all Amazon). The push returned HTTP 201 with count 3, all `created:true`. **1 existing deal repriced** (#8472) through `prisma.deal.update` plus a PriceHistory row. **1 rejected** for drift. IndexNow returned **HTTP 200 for 7 urls** (4 slugs plus 3 hubs).

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. Playwright was healthy, so the `t.me/s` fallback was not needed.
- One `browser_evaluate` read the sidebar. Only SB Loots and CoolzTricks had posts since 11-30t; both were opened with a trusted click on their `a[href="#<chatid>"]` row.

| Link | Resolved | Status |
|---|---|---|
| `amzn.to/4jL6xO5` | B0F7FBLD57 (source tag `collab-amafhh-21` stripped) | **New** |
| `amzn.to/3XWFKG3` | B0CKRC7V6W | **New** |
| `amzn.to/3V16jJr` | B0FLJKWTJ7 (source tag `bhavesh015-21` stripped) | **New** |
| `amazn.lt/WjYv5nQw` | B09WN8VNQQ | Duplicate of #8472. **Repriced** |
| `amazn.lt/qnwMmTdu` | B0CYW7SV7N | **Rejected**: drift |
| `link.amazon/B00Fq5TrK` | B0DC68FGXS | Already in the seen list, skip |
| SB Loots seeds/chia, Kwality Choco Flakes | n/a | Skip: grocery |
| HRX `myntr.it` | n/a | Skip: category page |
| CoolzTricks Amazon Now / Hyderabad | n/a | Skip: pincode-locked loot |

## Shortlinks and PDP verification

Every ASIN came from the resolved `/dp/` URL, not the shortlink code. Amazon PDPs were read through a same-origin fetch in logged-in tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- M.R.P.: the `#centerCol` M.R.P. line
- stock: `#availability` plus add-to-cart
- coupon: `[id*=coupon i]`
- image: `#landingImage[data-old-hires]`, HEAD 200

| ID | Product | Post | PDP | M.R.P. | Off | Stock | Verdict |
|---|---|---|---|---|---|---|---|
| B0F7FBLD57 | THE SACK CO. canvas tote bag for women | ₹199 | ₹199 | ₹899 | 78% | In stock, ATC | **New** #18044 |
| B0CKRC7V6W | Pure cotton dhoti kurta set for kids (boys) | ₹293 | ₹293 | ₹999 | 71% | In stock, ATC | **New** #18045. Price read on size 18-24 M |
| B0FLJKWTJ7 | Long-handle microfiber ceiling fan duster, 100 in extendable pole | ₹170 | ₹170 | ₹499 | 66% | In stock, ATC | **New** #18046 |
| B09WN8VNQQ | ZEBRONICS GT610 2 GB DDR3 graphics card (#8472) | n/a | ₹2,790 | ₹8,999 | 69% | In stock, ATC | **Repriced** from ₹2,920 |
| B0CYW7SV7N | Bajaj 140TS induction cooktop | ₹1,999 | ₹2,499 | ₹5,000 | n/a | In stock | **Rejected**: drift, and no coupon closes the ₹500 gap |

## Dedup and ₹ guard

- Before the push, all 3 new ASINs were checked against the prod DB by `productId`, slug substring and affiliateUrl substring (catches null-pid legacy rows): 0 matches.
- The push script's ₹ guard passed. Dry run: all 3 images HEAD 200. Links are `/dp/<ASIN>?tag=ashoksachdev-21`.
- #8472 was repriced with `prisma.deal.update`, not the bulk upsert (which rewrites slugs), and a PriceHistory row was written. The slug is unchanged.
  - The old title ("Gt610 2Gd3 … Multiconnectivity") and the old description (₹2774 / ₹8490 / 67%) were stale. Both were rewritten with ₹2,790 / ₹8,999 / 69%, checked 30 November 2026.
  - The empty howTo got the standard 3 steps.
  - The image was re-read from the PDP (`81LkkH2bYNL`).

## Seen list

`data/tg-multi-seen.json` gained 15 entries: 5 shortlinks stored as full URL and as code, plus 5 ASINs. It now holds 6,248 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 7 urls` (3 new slugs, 1 repriced slug, 3 hubs) |
| Prod pages | All 4 slugs returned 200 |
| Sitemap | ISR (30 min). New rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the deals immediately |

## CEO audit (about 21:10 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.10s, `/blog` 0.58s, `/sitemap.xml` 0.07s, `/feed.xml` 0.09s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW | 17,423 / 473 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18046 (this tick) | OK |
| Broadcast cursor | 18043 against a DB max of 18046. The gap is the 3 rows just pushed; the external cron picks them up next run | OK |
| Posts | 517 total, 0 coverless. Last 7 days (IST), 11-23 to 11-30: 2, 2, 2, 0, 2, 2, 2, 2 (11-26 = 0). 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead | Carried |
