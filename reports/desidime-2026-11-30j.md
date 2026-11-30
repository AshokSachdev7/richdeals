# DESIDIME-INGEST tick: 2026-11-30j (about 18:30 IST)

**Result:** **7 new deals LIVE** (#18014 to #18020, all Amazon). The push returned HTTP 201 with count 7, and all 7 rows came back `created:true`. IndexNow returned **HTTP 200 for 10 urls** (7 slugs plus 3 hubs).

## Stage 1 (`scripts/ingest-desidime.mjs`, cards only)

| Step | Count |
|---|---|
| Cards discovered (`/new` + homepage) | 33 |
| Dropped by the JUNK / GROCERY filters | 15 |
| Resolved through `visit.desidime.com` to a merchant URL | 13 |
| Dropped before resolve | NutriPro mixer (Flipkart `/product/p/` with no `/p/itm`, added to dd-dead), BHIM Hype Hour (Play Store app), Skyscanner (still on visit.desidime) |
| Already in the DB | 1: Skechers B0FD9R92Q7, #17935 at ₹419 |
| Rejected within the last 24 h | 1: Apollo circle membership ₹2 |
| Fresh | 11 |
| Skipped among the fresh | Kindle eBooks B0C1PC3BHJ ₹0 (multi-product freebie), BigBasket Redmi A7 Pro (no ld+json), 1mg free ferritin test (no ld+json) |
| Amazon PDPs to verify | 8, plus the Skechers repost |

## Amazon PDP verification

PDPs were read through a same-origin fetch in logged-in Playwright tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- M.R.P.: the `#centerCol` M.R.P. line
- stock: `#availability` plus add-to-cart
- coupon: `[id*=coupon i]` text
- image: `data-old-hires` / first hiRes, HEAD 200

No captcha, and no coupon on any of them.

| ASIN | Product | Card | PDP | M.R.P. | Off | Verdict |
|---|---|---|---|---|---|---|
| B0FVM66R56 | Puma Speedcat Plus Quilted Sneaker | ₹6,483 | ₹6,483 | ₹10,999 | 41% | **New** #18014. Only 2 left |
| B09YDCRSFT | MILTON Steely Prime insulated tiffin 500 ml, Purple | ₹366 | ₹366 | ₹1,045 | 65% | **New** #18015 |
| B093XCZ9TP | LENSKART BLU zero-power blue-cut glasses | ₹399 | ₹399 | ₹3,500 | 89% | **New** #18016. Only 2 left |
| B0FH51D583 | ASUS NUC 14 Essential NUC14MNK-B barebone mini PC, N150 | ₹18,500 | ₹18,500 | ₹39,900 (from the PDP; the card had none) | 54% | **New** #18017. Only 2 left |
| B0CKW71QPF | Amazon Basics 8-in-1 USB-C hub | ₹749 | ₹749 | ₹4,999 | 85% | **New** #18018 |
| B0GHP8G83F | PHILIPS 12W dimmable LED bulb, B22, pack of 4 | ₹279 | ₹279 | ₹796 | 65% | **New** #18019. "Pack of 4" confirmed from the full PDP title |
| B0GN2HJSFX | Miraggio Elinor hobo handbag | ₹2,200 | ₹2,200 | ₹5,499 | 60% | **New** #18020 |
| B0C74KYK7Z | Solimo Mars 1-seater leatherette recliner, Brown | ₹10,599 | ₹11,599 | ₹42,000 | n/a | **Rejected**: ₹1,000 drift. Added to `data/dd-rejected.json` |
| B0FD9R92Q7 | Skechers men's bamboo ankle socks, pack of 3 | ₹419 | ₹419 | ₹699 | 40% | Repost of #17935. The price is unchanged, so no reprice |

All 9 were in stock with an add-to-cart button.

## Dedup and copy check

- Before the push, all 8 ASINs were checked against the prod DB by `productId`, slug substring and affiliateUrl substring, which also catches null-pid legacy rows. 0 matches.
- The push script's ₹ guard passed: every ₹ figure in the title, description and howTo equals the price or the M.R.P.
- The copy uses PDP facts only. The ASUS copy tells buyers to check what memory and storage the barebone kit includes rather than assuming it.
- Affiliate links are `https://www.amazon.in/dp/<ASIN>?tag=ashoksachdev-21`, with DesiDime's `desidime01-21` stripped.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 10 urls` |
| Prod pages | All 7 new slugs returned 200 |
| Sitemap | ISR (30 min). New rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the deals immediately |

## CEO audit (about 18:32 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.10s, `/blog` 0.58s, `/sitemap.xml` 0.08s, `/feed.xml` 0.12s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,397 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #18020 (0 min old, this tick) | OK |
| Broadcast cursor | 18013 against a DB max of 18020. The gap is the 7 rows just pushed, and the external broadcast cron picks them up on its next run | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers few cards | Carried |
