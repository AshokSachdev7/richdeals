# DESIDIME-INGEST tick: 2026-11-29k (about 20:30 IST)

**Result:** **4 new deals pushed LIVE** (#17920 to #17923: 3 Amazon, 1 Myntra). **1 LIVE duplicate repriced** (#14657 Medimix ₹240 → ₹220). 2 fresh candidates rejected for price drift. IndexNow returned **HTTP 200 for 8 URLs**.

## Stage 1

`node --env-file=.env scripts/ingest-desidime.mjs` (cards only, no per-deal pages).

| Step | Count | Note |
|---|---|---|
| Cards discovered | 35 | `/new` + homepage |
| JUNK / GROCERY / other store | 19 dropped | |
| Dropped at resolve | 3 | OnPoints Play Store link, Flipkart mystery-box page, Amazon rewards page |
| Product-resolved | 13 | |
| Already in DB | 4 | Re-verified below |
| In 24h reject window | 2 | Instamart Lava phone, SBI hot water bag |
| Fresh | 7 | |

Legacy dedup (by `productId` case-insensitive, slug suffix and `affiliateUrl` contains) found no null-pid rows for any of the 6 store-product fresh pids.

## Pushed

`POST /admin/deals/bulk` returned 201 with `count: 4`, all `created: true`. Amazon prices were read in the logged-in Playwright tab (`#corePriceDisplay .a-price-whole`, `.basisPrice`, `#availability` + `#add-to-cart-button`, no captcha). The Myntra price came from `productLd` (ld+json, InStock). All copy is original, dated "checked on 29 November 2026", passed the ₹ guard, and images returned HEAD 200.

| id | pid | Store | Item | Price | MRP | Off |
|---|---|---|---|---|---|---|
| 17920 | B0HT39WNNJ | Amazon | Kids full-sleeve sweatshirt | ₹99 | ₹599 | 83% |
| 17921 | B0DWX8J3JS | Amazon | Blaupunkt SBW Chicago 20 2.1 soundbar, 120W | ₹3,899 | ₹12,990 | 70% |
| 17922 | B09K7RLCPL | Amazon | Philips HD9200/60 4.1L air fryer | ₹5,190 | ₹8,995 | 42% |
| 17923 | 29376162 | Myntra (InRDeals) | Zaveri Pearls Meenakari jewellery set | ₹950 | ₹8,450 | 89% |

- The Myntra card image was wrong, so the deal uses the ld+json `liveImage` from `assets.myntassets.com`.
- The soundbar and air fryer PDPs both said "Only 1 left in stock".
- Prod: the new slugs return 200.

## LIVE duplicates checked

| ASIN | Row | Card | PDP | Action |
|---|---|---|---|---|
| B0BSV42486 | #13507 Philips mixer | ₹2,520 | ₹2,799 / ₹6,295, in stock | Matches the DB. Unchanged (the card price is stale or post-coupon) |
| B0B49L5JH2 | #14657 Medimix soap ×5 | ₹220 | ₹220 / ₹440, in stock | **Repriced** ₹240 → ₹220 (50% off). `prisma.update` changed price, discount, title and description, plus a PriceHistory row |
| B0CSYKLNF3 | #17911 Dollar brief | ₹277 | No buy box on the size-parent ASIN; the size variants show AVAILABLE | Unchanged. Verified at ₹277 in 11-29j. The "unavailable" text is the twister false positive |
| B0BV2S3TNX | #17913 NIRLON cooker | ₹2,419 | ₹2,419 / ₹4,920, in stock | Matches the DB. Unchanged |

## Rejects and skips

| pid | Item | Reason |
|---|---|---|
| B0HJRNRDJ5 | Fire TV Stick compatible remote | Drift: card ₹484, PDP ₹499. Logged to `dd-rejected` (2203669) |
| B0FC2NZ8PC | RR Signature NeoAir Deco fan | Drift: card ₹1,407, PDP ₹1,457. Logged to `dd-rejected` (2203652) |
| f31717806e37 | Digihaat pooja thali | No ld+json, so the price can't be verified |

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with 5 slugs (4 new + the repriced Medimix). Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 8 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 20:30 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.15s, `/offers` 0.11s, `/blog` 0.56s, `/sitemap.xml` 0.06s, `/feed.xml` 0.07s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,304 / 0 / 0 / 0 | OK, up 4 |
| Newest deal / broadcast cursor | #17923 / 17919 | The cursor is 4 behind because these deals were just pushed. The external broadcast cron catches up on its next run |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 / SEO-less 0 | OK, rule met |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead (0/3 at 11-29j, 4th tick in a row; next probe at 20:53) | Carried |
