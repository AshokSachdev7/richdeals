# TELEGRAM-DEAL-MONITOR tick: 2026-11-30s (about 18:50 IST)

**Result:** **10 new deals LIVE** (#18021 to #18030: 9 Amazon, 1 Flipkart). The push returned HTTP 201 with count 10, and all 10 rows came back `created:true`. IndexNow returned **HTTP 200 for 13 urls** (10 slugs plus 3 hubs).

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. Playwright was healthy, so the `t.me/s` fallback was not needed.
- One `browser_evaluate` read the sidebar. Groups with new posts since the 17:45 tick were opened with a trusted click on their `a[href="#<chatid>"]` row. SB Loots carried most of the hour.

| Post since the 17:45 tick | Link | Status |
|---|---|---|
| CoolzTricks 18:41, bedsheet @229 | `amzn.to/4zQpnIy` → B0GF26LFS1 | **New** |
| SB Loots 17:44, HP combo | `amazn.lt/aQlXA7tR` → B0H42DYK8R | **New** |
| SB Loots 17:50, Stuffcool Klick | `amazn.lt/ICVjQQpI` → B0HJV9DWJL | **New** |
| SB Loots 17:50, Stuffcool Major Ultra | `amazn.lt/3erF90RC` → B0D5JKBJTQ | **New** |
| SB Loots 18:09, Ambrane air duster | `amazn.lt/8MY40UKz` → B0HDP3HXN2 | **New** |
| SB Loots 18:13, Home Centre mirror | `amazn.lt/EWf5ASWE` → B0G4DCGKSN | **New** |
| SB Loots 18:24, Zebronics party speaker | `amazn.lt/PKwVdyvj` → B0FTZ4L8G3 | **New** |
| SB Loots 18:29, electric hot water bag | `amzn.to/4tt0KzT` → B0HNSCP48C | **New** |
| SB Loots 18:35, BSB comforter | `amazn.lt/07zDiBpN` → B0FFGT7XGT | **New** |
| CoolzTricks 17:58, BOLDFIT jacket | `fkrt.cc/zfW0xgX` → Flipkart `itm8b53a325e82ca` / pid JCKHPHPXJFZSMDN5 | **New** |
| SB Loots, Stuffcool 25000mAh | → B0FL2H8HZ6 | Skip: post price cut off in the scrape (drift uncheckable), only 15% off |
| SB Loots, Anjeer 1 kg | → B0HM8FL6W9 | Skip: grocery, and no image |
| Flipkart `fktr.in/3E6zxlN` | `/product/p/` with no itm | Skip: in dd-dead |
| Dealzone 18:02 | `link.amazon/B0j1ZmSir` → B0GHP8G83F | Duplicate of #18019. PDP still ₹279, no reprice |
| CoolzTricks 17:01 / SB Loots 17:56 / Dealzone 17:53 | n/a | Skip: Amazon Now loot / Ajio category / Levi's category |

## Shortlinks and PDP verification

Every ASIN came from the resolved `/dp/` URL, not the shortlink code. Amazon PDPs were read through a same-origin fetch in logged-in tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- M.R.P.: the `#centerCol` M.R.P. line
- stock: `#availability` plus add-to-cart
- coupon: `[id*=coupon i]`
- image: `#landingImage[data-old-hires]` / first `"hiRes"`, HEAD 200

The Flipkart PDP was read in tab 2 (ld+json Product offer price + availability, M.R.P. from the `"mrp"` value).

| ID | Product | Post | PDP | M.R.P. | Off | Stock | Verdict |
|---|---|---|---|---|---|---|---|
| B0GF26LFS1 | Jaipuri single bed cotton bedsheet + 1 pillow cover, Grey | ₹229 | ₹229 | ₹1,499 | 85% | In stock, ATC | **New** |
| B0H42DYK8R | HP CS10 G2 wireless mouse + keyboard combo | ₹799 | ₹799 | ₹1,999 | 60% | In stock, ATC | **New** |
| B0HJV9DWJL | Stuffcool Klick 10000mAh magnetic wireless power bank, 20W | ₹2,049 | ₹2,049 | ₹2,999 | 32% | In stock, ATC | **New** |
| B0D5JKBJTQ | Stuffcool Major Ultra 20000mAh 65W PD power bank | ₹2,649 | ₹2,649 | ₹4,990 | 47% | In stock, ATC | **New** |
| B0HDP3HXN2 | Ambrane AeroFlow 01 cordless air duster, 120W BLDC | ₹2,599 | ₹2,599 | ₹5,999 | 57% | In stock, ATC | **New**. 2% clip coupon noted in copy |
| B0G4DCGKSN | Home Centre Saga standing full-length mirror, Black | ₹1000-off coupon post | ₹5,999 | ₹29,997 | 80% | In stock, ATC | **New**. Price stored = PDP price; coupon mentioned without a ₹ figure (₹ guard) |
| B0FTZ4L8G3 | Zebronics 150W party speaker, Auracast, wireless mic | ₹10,499 | ₹10,499 | ₹42,999 | 76% | In stock, ATC | **New** |
| B0HNSCP48C | Electric hot water bag | ₹169 | ₹169 | ₹499 | 66% | In stock, ATC | **New** |
| B0FFGT7XGT | BSB HOME reversible microfiber comforter, double | ₹799 | ₹799 | ₹2,999 | 73% | In stock, ATC | **New** |
| JCKHPHPXJFZSMDN5 | BOLDFIT full sleeve men puffer jacket (Flipkart) | ₹699 | ₹699 | ₹1,999 | 65% | InStock | **New**. Affiliate `?pid=…&affid=djhackraj` on the `/p/itm…` path |

Before the push, all 10 IDs were checked against the prod DB by `productId`, slug substring and affiliateUrl substring (catches null-pid legacy rows): 0 matches. The push script's ₹ guard passed: every ₹ figure equals the price or the M.R.P. Dry run: all 10 images HEAD 200. Source tags stripped; Amazon links are `/dp/<ASIN>?tag=ashoksachdev-21`.

## Seen list

`data/tg-multi-seen.json` gained 37 entries (12 shortlinks stored as full URL and code, 11 ASINs including the 2 skipped, the Flipkart pid and itm). It now holds 6,202 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 13 urls` |
| Prod pages | All 10 new slugs returned 200 |
| Sitemap | ISR (30 min). New rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the deals immediately |

## CEO audit (about 18:50 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.15s, `/offers` 0.10s, `/blog` 0.63s, `/sitemap.xml` 0.06s, `/feed.xml` 0.10s, `/api/deals` 0.13s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,407 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #18030 (0 min old, this tick) | OK |
| Broadcast cursor | 18020 against a DB max of 18030. The gap is the 10 rows just pushed, and the external broadcast cron picks them up on its next run | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 2, 0, 2, 2, 2 (11-23 → 11-30, 11-26 = 0). 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers few cards | Carried |
