# DESIDIME-INGEST tick: 2026-11-29i (about 16:30 IST)

**Result:** **3 new deals pushed LIVE** (`count 3`, ids 17905–17907): 1 Amazon and 2 Myntra (through InRDeals). Two LIVE duplicates had moved on the PDP and were **repriced**: #13507 Philips went from ₹3,462 to ₹2,799, and #10592 Bajaj went from ₹7,711 to ₹7,167. Three candidates were rejected for price drift. IndexNow returned **HTTP 200 for 8 URLs**.

## Stage 1

`ingest-desidime.mjs` stage 1 read cards only, with no per-deal pages.

| Step | Count | Note |
|---|---|---|
| Cards discovered | 31 | `/new` plus the homepage |
| Dropped (JUNK, GROCERY or other store) | 15 | |
| Resolved to a product | 14 | Through `visit.desidime.com` to the merchant URL. Dropped at resolve: a Bajaj credit-card offer (Play Store link) and a Jompers Flipkart category page |
| Already in the DB | 6 | Dedup by productId, including null-pid legacy rows |
| In the 24h reject window | 1 | Drontika B0DQYJLTW2 |
| Fresh | 7 | 1 skipped in-script: SBI Life free hot water bag (no ld+json, not a product) |
| Legacy-row check | 0 hits | No row matched the fresh ids by productId, slug or affiliateUrl |

## Pushed

Amazon was read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`. Myntra was verified through `productLd()` (ld+json price within ±₹1, InStock).

| id | pid | Store | Item | Card | Live | MRP | Off |
|---|---|---|---|---|---|---|---|
| 17905 | B0GHFLWT39 | Amazon | Cortina 380 GSM microfiber bath towel, 70 x 140 cm, red | ₹157 | ₹157 | ₹1,449 | 89% |
| 17906 | 26893594 | Myntra | Arrow men slim-fit notched-lapel single-breasted blazer | ₹4,399 | ₹4,399 | ₹7,999 | 45% |
| 17907 | 39377750 | Myntra | Arrow notched-lapel single-breasted slim-fit blazer | ₹3,371 | ₹3,371 | ₹8,427 | 60% |

- **Push:** `/admin/deals/bulk` returned 201 with `count 3`, all `created:true`, all `status:LIVE`.
- **Affiliate:** Amazon uses `amazon.in/dp/<ASIN>?tag=ashoksachdev-21`. Myntra uses InRDeals `inr.deals/track?id=inr678975705…&url=https%3A%2F%2Fwww.myntra.com%2F<pid>`. DesiDime's Cuelinks `utm_*` was stripped.
- **Copy:** original descriptions dated "checked on 29 November 2026". No invented specs. The ₹ guard passed, and every image returned 200 on a HEAD request (Amazon `61V71E1SHPL`, Myntra assets.myntassets.com from the PDP ld+json).
- **Prod:** `/cortina-380-gsm-microfiber-bath-towel-70x140cm-red-b0ghflwt39` and `/arrow-notched-lapel-single-breasted-slim-fit-blazer-39377750` return 200.

## LIVE duplicates checked

| id | ASIN | Item | Result |
|---|---|---|---|
| 13507 | B0BSV42486 | Philips HL7759/00 mixer grinder | DB had ₹3,462 / ₹6,295. The PDP shows **₹2,799** / ₹6,295 (56% off), in stock. **Repriced** |
| 10592 | B0D49PXZ6M | Bajaj Armour Contempo 15L water heater | DB had ₹7,711 / ₹17,900. The PDP shows **₹7,167** / ₹17,900 (60% off), in stock. **Repriced** |
| 17417 | B0DZX4LWW5 | Havells | Matches ₹1,790. Unchanged |
| 17861 | B0C9TPXL32 | Go24 | DB ₹797, PDP ₹796. Within ±₹1. Unchanged |
| 17896, 17897 | B08216FRDM, B0BY4VBJD2 | CELLO, GODOX | Verified in 11-29h. Unchanged |

**Reprices:** done with `prisma.deal.update`. Price, MRP, discount and image were updated, and the title, description and howTo were rewritten with the new ₹ figures (Bajaj's unformatted `₹7711` / `₹17900` now read `₹7,167` / `₹17,900`). The ₹ guard passed. A `PriceHistory` row was added for each. Slugs were not changed.

## Rejects

Appended to `data/dd-rejected.json` (2,432 keys):

| ASIN | Item | Reason |
|---|---|---|
| B0F7X91KX3 | CareFoam mattress protector | The card said ₹266 but the PDP says ₹519, with no MRP and no add-to-cart |
| B0HLZRLZVR | Shark HP150IN air purifier | The card said ₹17,102 but the PDP says ₹17,999 |
| B0C9RTQWDV | Little Rituals baby sunscreen SPF 50, 50 g | The card said ₹691 but the PDP says ₹777 |

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the 3 new slugs and the 2 repriced slugs. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 8 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 16:30 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.20s, `/offers` 0.13s, `/blog` 0.48s, `/sitemap.xml` 0.08s, `/feed.xml` 0.10s, `/api/deals` 0.13s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,288 / 469 / 0 / 0 / 0 | OK, up 3 |
| Newest deal / broadcast cursor | #17907 / 17904 | The cursor is 3 behind because these deals were just pushed. The external broadcast cron catches up on its next run |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met. Next CONTENT-SEO run at about 18:39 |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead (0/2 at 11-29h) | Carried |
