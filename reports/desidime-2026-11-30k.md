# DESIDIME-INGEST tick: 2026-11-30k (about 20:30 IST)

**Result:** **6 new deals LIVE** (#18038 to #18043, all Amazon). The push returned HTTP 201 with count 6, all `created:true`. **2 existing deals repriced** (#839, #5175) through `prisma.deal.update` plus a PriceHistory row. **2 rejected** for drift. IndexNow returned **HTTP 200 for 11 urls** (8 slugs plus 3 hubs).

## Stage 1 (cards only, no per-deal pages)

| Step | Count |
|---|---|
| Cards discovered (`/new` + homepage) | 34 |
| Dropped by JUNK / GROCERY filters or unsupported store | 11 |
| Buy Now resolved through `visit.desidime.com` | 15 |
| Already in the DB (dedup by productId) | 3: #839, #1544, #5175. PDP re-read anyway (repost usually means the price moved) |
| Rejected in the last 24 h (`data/dd-rejected.json`) | 2: 1mg ferritin, Solimo B0C74KYK7Z |
| Fresh | 10 |
| Skipped before verify | 2: Instamart Senco silver (no ld+json, price unverifiable); ZOOMELLA B0FXFQJ173 (rejected in tg 11-30t, price read "1") |

## Amazon PDP verification

PDPs were read through a same-origin fetch in logged-in Playwright tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- M.R.P.: the `#centerCol` M.R.P. line
- stock: `#availability` plus add-to-cart
- coupon: `[id*=coupon i]`
- image: `#landingImage[data-old-hires]`, HEAD 200

| ASIN | Product | Card | PDP | M.R.P. | Off | Verdict |
|---|---|---|---|---|---|---|
| B0BM3D3VQW | Jack & Jones printed slim fit casual shirt | ₹700 | ₹700 | ₹3,499 | 80% | **New** #18038. "Only 1 left in stock" |
| B0FFHCDFDC | Gap floral print short-sleeve shirt | ₹599 | ₹599 | ₹1,999 | 70% | **New** #18039 |
| B0G2RHG2KF | Gap embroidered crew-neck sweatshirt | ₹749 | ₹749 | ₹2,499 | 70% | **New** #18040 |
| B0GZK49LQQ | Self-adhesive transparent wall hooks, pack of 10 | ₹24 | ₹24 | ₹99 | 76% | **New** #18041 |
| B0DWWY1FVV | ZEBRONICS 120W soundbar with subwoofer, HDMI ARC | ₹3,699 | ₹3,699 | ₹11,999 | 69% | **New** #18042 |
| B0F3LK3XWQ | Nu Republic Dread Chill mobile gaming cooler | ₹699 | ₹699 | ₹1,999 | 65% | **New** #18043 |
| B07VHFMZHJ | Instant Vortex Plus 6 L air fryer | ₹11,102 | ₹11,999 | ₹20,999 | n/a | **Rejected**: drift. The card price likely includes a bank offer |
| B0HHR9V9SJ | Lumio Arc 7 projector | ₹32,769 | ₹34,990 | ₹64,999 | n/a | **Rejected**: drift. The ₹500 coupon still leaves ₹34,490 |
| B0D96HMLYX | Amazon Basics 20000mAh 22.5W power bank (#839) | ₹1,135 | ₹1,135 | ₹3,999 | 72% | **Repriced** from ₹1,449. Junk title rewritten, 3-step howTo |
| B006LXBS24 | Revlon compact (#1544) | ₹174 | ₹174 | ₹622 | 72% | Unchanged. 3% clip coupon |
| B0D1K91D1Z | NUUK REN GO car vacuum (#5175) | ₹3,408 | ₹3,699 | ₹5,699 | 35% | **Repriced** from a stale ₹3,239 to the PDP price (card is post-coupon) |

## Dedup and copy check

- All 6 new ASINs were checked against the prod DB by `productId`, slug substring and affiliateUrl substring (catches null-pid legacy rows) before the push: 0 matches.
- The push script's ₹ guard passed: every ₹ figure in title, description and howTo equals the price or the M.R.P. Dry run: all 6 images HEAD 200. Links are `/dp/<ASIN>?tag=ashoksachdev-21`; DesiDime's `desidime01-21` never reaches us.
- Both reprices used `prisma.deal.update`, not the bulk upsert (which rewrites slugs), and each wrote a PriceHistory row.
- B07VHFMZHJ and B0HHR9V9SJ were added to `data/dd-rejected.json` (2,467 keys).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 11 urls` (6 new and 2 repriced slugs, plus 3 hubs) |
| Prod pages | All 8 slugs returned 200 |
| Sitemap | ISR (30 min). New rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the deals immediately |

## CEO audit (about 20:30 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.16s, `/offers` 0.08s, `/blog` 0.55s, `/sitemap.xml` 0.06s, `/feed.xml` 0.10s, `/api/deals` 0.12s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW | 17,420 / 473 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18043 (this tick) | OK |
| Broadcast cursor | 18037 against a DB max of 18043. The gap is the 6 rows just pushed; the external cron picks them up next run | OK |
| Posts | 517 total, 0 coverless. 11-30 (IST) = 2 | OK |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead | Carried |
