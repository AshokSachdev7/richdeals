# DESIDIME-INGEST tick: 2026-11-29f (about 10:30 IST)

**Result:** **3 new deals pushed LIVE** (`count 3`, ids 17869–17871). One LIVE duplicate was **repriced** (#9835, with a PriceHistory row), and two LIVE duplicates the PDP shows as unavailable were set to **EXPIRED** (#17462, #17742). Two card prices were wrong (Bajaj, Spacewood), so those deals were pushed at the PDP price. IndexNow returned **HTTP 200 for 7 URLs**.

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count | Note |
|---|---|---|
| Discovered (`/new` + homepage) | 34 | |
| Dropped by JUNK / GROCERY / RESTRICTED, or another store that did not resolve | 25 | |
| Resolved to a single product (`visit.desidime.com` → merchant URL) | 9 | All Amazon, so no non-Amazon ld+json checks were needed |
| Already in the DB | 4 | Dedup by productId, slug suffix and affiliateUrl, which also catches legacy rows with a null productId |
| Rejected less than 24h ago (`dd-rejected`) | 2 | B0CWLP15LD Saffola Muesli, B0GDF53VKF KTC monitor |
| Fresh, read on the PDP | 3 | All 3 pushed |

## Pushed

Each was checked with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`, and the image from `colorImages`. No captcha.

| id | ASIN | Item | Card | PDP (pushed) | MRP | Off | Stock |
|---|---|---|---|---|---|---|---|
| 17869 | B0H8YBTV14 | Bajaj MX 17 1600W steam iron | ₹1,210 | **₹1,259** | ₹3,280 | 62% | In stock |
| 17870 | B082BCYZTD | Toyshine Bot Robot Pioneer toy (orange) | ₹499 | ₹499 | ₹899 | 44% | In stock |
| 17871 | B0DWXMXXPN | Spacewood Lilly queen engineered-wood bed with box storage | ₹14,049 | **₹18,099** | ₹55,199 | 67% | In stock |

- **Push:** `/admin/deals/bulk` returned 201 with `count 3`, all 3 `created:true`, and all 3 are `status:live`. A DB read confirms LIVE status, the price and the image on each row.
- **Copy:** original descriptions dated "checked on Amazon.in on 29 November 2026". No specs were invented; the feature facts come from the PDP bullets. The ₹ guard passed (only price and MRP appear), and each image returned 200 on a HEAD request. The Toyshine image is the SL1500 hi-res, not the SY300 thumbnail the first read returned.
- **Prod:** `/bajaj-mx-17-…-b0h8ybtv14` returns 200.
- **Slugs:**
  - `bajaj-mx-17-1600w-steam-iron-non-stick-soleplate-b0h8ybtv14`
  - `toyshine-bot-robot-pioneer-toy-for-kids-orange-b082bcyztd`
  - `spacewood-lilly-queen-size-engineered-wood-bed-box-storage-b0dwxmxxpn`

## LIVE duplicates checked

| id | ASIN | Item | DB | Card | PDP | Action |
|---|---|---|---|---|---|---|
| 9835 | B0D485H6VC | Signoraware Shake N Shake 500ml bottle | ₹167 / ₹195 | ₹73 | ₹73 / ₹195, in stock, add-to-cart | **Repriced** to ₹73 / 63% off. A PriceHistory row was written; the ₹ figure and discount in the title and description were updated |
| 17606 | B0F9FNDGJB | BonKaso spray mop | ₹698 / ₹3,999 | ₹698 | ₹698 / ₹3,999, in stock | Unchanged |
| 17462 | B0H7B1BDXV | ATTRO lunch box | ₹147 / ₹698 | ₹134 | No core price, no add-to-cart, 0 offers on the all-offers listing, "Currently unavailable." | **Set to EXPIRED.** The page stays live with the expired banner, goes noindex and drops out of the sitemap |
| 17742 | B0GP18J4BT | Sanfe toothbrush, pack of 5 | ₹83 / ₹199 | ₹83 | No core price, no add-to-cart, 0 offers, "Currently unavailable." | **Set to EXPIRED** |

## Rejects

None new. `data/dd-rejected.json` is unchanged by this tick.

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the 3 new slugs plus #9835. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 7 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 10:35 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.10s, `/blog` 0.54s, `/sitemap.xml` 0.09s, `/feed.xml` 0.10s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,252 (+3 new, −2 expired) / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17871 (just pushed) / 17868 | OK. #17869–17871 are queued for the external broadcast cron |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met. CONTENT-SEO runs at about 12:39 IST |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). #9835's legacy title has an unclosed "(500ml" | Carried |
