# DESIDIME-INGEST tick: 2026-12-01a (about 00:30 IST)

**Result:** **5 new deals LIVE** (#18062 to #18066: 4 Flipkart, 1 Amazon). The push returned HTTP 201 with count 5, all `created:true`. **1 existing deal repriced** (#14392 boAt Bassheads 900, ₹799 → ₹849) through `prisma.deal.update` plus a PriceHistory row. **0 new rejects.** IndexNow returned **HTTP 200 for 9 urls** (6 slugs plus 3 hubs).

## Stage 1 (cards only, no per-deal pages)

| Step | Count |
|---|---|
| Cards discovered (`/new` + homepage) | 36 |
| Dropped by JUNK / GROCERY filters or no single-product resolve | 24 |
| Resolved to a single product after `visit.desidime.com` resolve | 12 |
| Already in the DB (reposts) | 4 |
| Rejected in the last 24 h (`dd-rejected.json`): 1mg Ferritin test, Solimo Mars B0C74KYK7Z, Instamart Senco silver | 3 |
| Fresh candidates | 5 |

## Verification

Amazon: same-origin fetch in logged-in Playwright tab 1 (`#corePriceDisplay_desktop_feature_div .a-price-whole`, `#centerCol` M.R.P., `#availability` plus add-to-cart, `#landingImage[data-old-hires]`). Flipkart: ld+json `Product.offers` in Playwright tab 2 (curl gets a 403 reCAPTCHA), ±₹1 and InStock.

| ID | Product | Product page | M.R.P. | Off | Verdict |
|---|---|---|---|---|---|
| SGLF79DQR8NQAT2W | Fastrack Wayfarer sunglasses, green, 58 mm (Flipkart) | ₹509 (InStock) | ₹1,200 | 58% | **New** #18062 |
| BKPHNS8ZUMHUNNUF | Kamiliant (American Tourister) VECTOR X 30 L laptop backpack, black (Flipkart) | ₹649 (InStock) | ₹2,248 | 71% | **New** #18063 |
| BKPFEJKC9EPKBMZG | Wildcraft Daredevil 43 L laptop backpack, grey/black (Flipkart) | ₹1,049 (InStock) | ₹3,099 | 66% | **New** #18064 |
| BKPF7AV5B4UVZJBQ | Wildcraft Seek 30 L laptop backpack, red (Flipkart) | ₹779 (InStock) | ₹2,299 | 66% | **New** #18065 |
| B003SOZXNE | Stagg SGC6 standard instrument cable, 6 m (Amazon) | ₹1,063 (in stock, add-to-cart) | ₹2,349 | 55% | **New** #18066. Source tag `desidime01-21` stripped |

### Reposts already live

| ID | Product | Live | Product page | Action |
|---|---|---|---|---|
| B074ZF7PVZ | boAt Bassheads 900 (#14392) | ₹799 | ₹849 | **Repriced** to ₹849, M.R.P. ₹2,490, 66% |
| B0FFHCDFDC | Gap shirt (#18039) | ₹599 | ₹599 | Unchanged |
| B0G2RHG2KF | Gap sweatshirt (#18040) | ₹749 | ₹749 | Unchanged (only 5 left) |
| B0GMQ18V6Z | Amazon Basics 20000 mAh power bank (#18055) | ₹1,267 | ₹1,267 | Unchanged |

## Dedup and copy check

- All 5 new ids were checked against the prod DB by `productId`, slug substring and affiliateUrl substring (catches null-pid legacy rows): 0 matches.
- Titles and descriptions are original. Images come from the marketplace CDNs (`rukmini1.flixcart.com`, `m.media-amazon.com`). The push script's ₹ guard passed.
- Links: Amazon `/dp/B003SOZXNE?tag=ashoksachdev-21`; Flipkart `/p/itm…?pid=…&affid=djhackraj`.
- #14392 repriced with `prisma.deal.update`, not the bulk upsert (which rewrites slugs). PriceHistory row written. Slug unchanged (`boat-bassheads-900-wired-on-ear-headphones-b074zf7pvz`). Title and description rewritten with ₹849 / ₹2,490 / 66%, checked 1 December 2026.
- `data/dd-rejected.json` unchanged (no new rejects).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 9 urls` (5 new and 1 repriced slug, plus 3 hubs) |
| Prod pages | All 6 slugs return 200 |
| Sitemap | ISR (30 min). New rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the deals immediately |

## CEO audit (about 00:31 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.15s, `/offers` 0.10s, `/blog` 0.50s, `/sitemap.xml` 0.06s, `/feed.xml` 0.08s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW | 17,443 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18066 (this tick) | OK |
| Broadcast cursor | 18061 against a DB max of 18066. The gap is the 5 rows just pushed; the external cron picks them up next run | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. 11-24 to 11-30 (IST): 2, 2, 0, 2, 2, 2, 2. 12-01 = 0 so far, 31 min into the IST day; CONTENT-SEO fires about 00:39 IST | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- The IFS redirector is dead (0 of 90 in 11-30l). The thumb-id fallback covers part of it.
