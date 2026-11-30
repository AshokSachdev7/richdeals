# DESIDIME-INGEST tick: 2026-11-30l (about 22:20 IST)

**Result:** **5 new deals LIVE** (#18054 to #18058: 2 Amazon, 2 Flipkart, 1 Samsonite via Cuelinks). The push returned HTTP 201 with count 5, all `created:true`. **1 existing deal repriced** (#7689 Toshiba 32" TV, ₹15,741 → ₹12,999) through `prisma.deal.update` plus a PriceHistory row. **6 rejected or skipped.** IndexNow returned **HTTP 200 for 9 urls** (6 slugs plus 3 hubs).

## Stage 1 (cards only, no per-deal pages)

| Step | Count |
|---|---|
| Cards discovered (`/new` + homepage) | 36 |
| Resolved to a single product after JUNK / GROCERY filters and `visit.desidime.com` resolve | 18 |
| Already in the DB (reposts) | 5 |
| Rejected in the last 24 h (`dd-rejected.json`) | 2 |
| Fresh candidates | 11 |

## Verification

Amazon: same-origin fetch in logged-in Playwright tab 1 (`#corePriceDisplay_desktop_feature_div .a-price-whole`, `#centerCol` M.R.P., `#availability` plus add-to-cart, `#landingImage[data-old-hires]`; mobile `/gp/aw/d/ASIN` fallback). Non-Amazon: `productLd()` ld+json price (±₹1) and InStock.

| ID | Product | Card | Product page | M.R.P. | Off | Verdict |
|---|---|---|---|---|---|---|
| B0D4VQ5NDD | Louis Philippe men's slim fit pique polo | ₹533 | ₹533 | ₹1,499 | 64% | **New** #18054 |
| B0GMQ18V6Z | Amazon Basics 20000 mAh 35W PD power bank | ₹1,267 | ₹1,267 | ₹2,999 | 58% | **New** #18055 |
| ACCHJFFPTVJMFTGW | Mivi DuoPods Oris (Flipkart) | ₹599 | ₹599 | ₹999 | 40% | **New** #18056 |
| ACCH2Z7RFHEFNPSP | ZEBRONICS Juke Bar 9451 600W soundbar (Flipkart) | ₹8,699 | ₹8,699 | ₹52,999 | 84% | **New** #18057. The M.R.P. is the listed figure; the copy states it plainly with no hype |
| ss-149197-1627 | Samsonite Virtuosa weekender (samsonite.in) | ₹4,800 | ₹4,800 | none | n/a | **New** #18058. No M.R.P. in ld+json, so no discount is claimed. Cuelinks link |
| B0FDL28K43 | Toshiba 32" HD Ready smart LED TV (#7689) | ₹10,199 | ₹12,999 | ₹24,999 | 48% | **Repriced** from ₹15,741. The card's ₹10,199 is a bank / coupon price, not the PDP price |
| B0851666LY | MILTON Crisp DLX | ₹559 (set of 3) | ₹540, single 1.05 L variant | n/a | n/a | **Rejected**: variant mismatch |
| B00NAS2Q5Q | MILTON Crisp Deluxe, set of 3 | ₹534 | none | n/a | n/a | **Rejected**: no buy box |
| B0C33ZD5PJ | PUMA Softride Symmetry | ₹2,399 | none | n/a | n/a | **Rejected**: no buy box, unavailable |
| SAYGHU4BKRSZ88WD | Insta360 X3 (Flipkart) | ₹23,770 | drift | n/a | n/a | **Rejected**: drift |
| B07S35FKDB | Nike deodorant pack | ₹284 | not read | n/a | n/a | **Skip**: cosmetics (same call as IFS 11-30k) |
| Rangriti `a2b384a9c3a1` | Rangriti | n/a | no ld+json | n/a | n/a | **Skip**: sale hub |

### Reposts already live

| ID | Product | Live | Product page | Action |
|---|---|---|---|---|
| B08D5XK13T | Ant Esports (#17738) | ₹999 | ₹999 | Unchanged |
| B0FFHCDFDC | Gap shirt (#18039) | ₹599 | ₹599 | Unchanged |
| B0G2RHG2KF | Gap sweatshirt (#18040) | ₹749 | ₹749 | Unchanged |
| B0FD9R92Q7 | Skechers socks (#17935) | ₹419 | ₹419 | Unchanged |
| B0FDL28K43 | Toshiba 32" TV (#7689) | ₹15,741 | ₹12,999 | Repriced (above) |

## Dedup and copy check

- All 5 new ids were checked against the prod DB by `productId`, slug substring and affiliateUrl substring (catches null-pid legacy rows): 0 matches.
- The push script's ₹ guard passed. Dry run: all 5 images HEAD 200.
- Links: Amazon `/dp/<ASIN>?tag=ashoksachdev-21`; Flipkart `/p/itm…?pid=…&affid=djhackraj`; Samsonite `linksredirect.com/?cid=527&source=linkkit&url=<encoded>`.
- #7689 repriced with `prisma.deal.update`, not the bulk upsert (which rewrites slugs). PriceHistory row written. Slug unchanged (`toshiba-32-inch-hd-ready-smart-led-tv-32v35rp`). Title, description and howTo rewritten with ₹12,999 / ₹24,999 / 48%, checked 30 November 2026.
- `data/dd-rejected.json` gained 6 ids (2204176, 2204171, 2204167, 2204165, 2204151, 2204148); 2,475 total.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 9 urls` (5 new and 1 repriced slug, plus 3 hubs) |
| Prod pages | All 6 slugs returned 200 |
| Sitemap | ISR (30 min). New rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the deals immediately |

## CEO audit (about 22:20 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.14s, `/offers` 0.11s, `/blog` 0.65s, `/sitemap.xml` 0.06s, `/feed.xml` 0.09s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW | 17,435 / 473 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18058 (this tick) | OK |
| Broadcast cursor | 18053 against a DB max of 18058. The gap is the 5 rows just pushed; the external cron picks them up next run | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST), 11-23 to 11-30: 2, 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- The IFS redirector is flapping (5 of 94 in 11-30k). The thumb-id fallback covers it.
