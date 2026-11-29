# DESIDIME-INGEST tick: 2026-11-29j (about 18:20 IST)

**Result:** **8 new deals pushed LIVE** (`count 8`, ids 17910–17917): 4 Amazon, 3 Myntra (through InRDeals) and 1 Flipkart. Two candidates were rejected for price drift and 2 were skipped. Two LIVE duplicates were re-read and were unchanged. IndexNow returned **HTTP 200 for 11 URLs**.

## Stage 1

`ingest-desidime.mjs` stage 1 read cards only, with no per-deal pages.

| Step | Count | Note |
|---|---|---|
| Cards discovered | 32 | `/new` plus the homepage |
| Dropped (JUNK, GROCERY or other store) | 13 | |
| Dropped at resolve | 3 | A Punya Flipkart category page, a Hisense `/item/p/product` page and a BHIM Play Store link |
| Resolved to a product | 15 | Through `visit.desidime.com` to the merchant URL |
| Already in the DB | 2 | Dedup by productId |
| In the 24h reject window | 1 | SBI Life hot water bag |
| Fresh | 12 | |
| Legacy-row check | 0 hits | No row matched the 8 pushed ids by productId (any case), slug suffix or affiliateUrl |

## Pushed

Amazon was read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`. Myntra was verified through `productLd()` (ld+json price within ±₹1, InStock). Flipkart was read from the ld+json in a Playwright tab (curl gets reCAPTCHA).

| id | pid | Store | Item | Price | MRP | Off |
|---|---|---|---|---|---|---|
| 17910 | B0GWQR5GCW | Amazon | Mario brown masking tape, 20 m x 6 mm | ₹155 | ₹699 | 78% |
| 17911 | B0CSYKLNF3 | Amazon | Dollar Bigboss men's solid cotton brief | ₹277 | ₹1,690 | 84% |
| 17912 | B0FBLWPTN3 | Amazon | Havells Signa 5 L instant water heater | ₹4,090 | ₹7,090 | 42% |
| 17913 | B0BV2S3TNX | Amazon | NIRLON induction-base aluminium pressure cooker set, 2 + 3 + 5 L | ₹2,419 | ₹4,920 | 51% |
| 17914 | 41420998 | Myntra | Accessorize London heart-lock bow keyring / bag charm | ₹576 | ₹1,695 | 66% |
| 17915 | 39326328 | Myntra | Shaya by CaratLane gold-plated pendant with chain | ₹1,150 | ₹2,300 | 50% |
| 17916 | 31430396 | Myntra | Rubans 24K gold-plated ruby kundan necklace set with jhumkas | ₹490 | ₹3,475 | 86% |
| 17917 | LSKHQYDGHK66KKUS | Flipkart | Staze Gloss Lock 2-in-1 lipstick, I'm Dreamy, 7 g | ₹199 | ₹499 | 60% |

- **Push:** `/admin/deals/bulk` returned 201 with `count 8`, all `created:true`, all `status:LIVE` in the DB.
- **Affiliate:** Amazon uses `amazon.in/dp/<ASIN>?tag=ashoksachdev-21`. Myntra uses InRDeals `inr.deals/track?id=inr678975705…&url=https%3A%2F%2Fwww.myntra.com%2F<pid>`. Flipkart uses `/p/itm…?pid=LSKHQYDGHK66KKUS&affid=djhackraj`. DesiDime's tags were stripped.
- **Copy:** original descriptions dated "checked on 29 November 2026". No invented specs. The ₹ guard passed, and every image returned 200 on a HEAD request.
- **Prod:** `/havells-signa-5l-instant-water-heater-geyser-b0fblwptn3` returns 200.

## LIVE duplicates checked

| id | ASIN | Item | Result |
|---|---|---|---|
| 13507 | B0BSV42486 | Philips HL7759/00 mixer grinder | PDP ₹2,799 / ₹6,295 matches the DB (repriced in 11-29i). Unchanged |
| 10592 | B0D49PXZ6M | Bajaj Armour Contempo 15L water heater | PDP ₹7,167 / ₹17,900 matches the DB (repriced in 11-29i). Unchanged |

## Rejects and skips

Logged in `data/dd-rejected.json` (2,435 keys):

| pid | Item | Reason |
|---|---|---|
| B0F5PXXWM9 | Aquaguard water purifier | The card said ₹10,999 but the PDP says ₹11,999 |
| B0H34X873X | Mille yeast protein | The card said ₹2,489 but the PDP says ₹2,621. It is also a protein supplement |
| (Instamart) | Lava phone | Skipped. Quick commerce is location-locked |
| (Happilo) | Rakhi gift pack | Skipped. Food, and seasonal |

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the 8 new slugs. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 11 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 18:20 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.24s, `/offers` 0.08s, `/blog` 0.55s, `/sitemap.xml` 0.08s, `/feed.xml` 0.11s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price or image | 17,298 / 469 / 0 / 0 | OK, up 8 |
| Newest deal / broadcast cursor | #17917 / 17909 | The cursor is 8 behind because these deals were just pushed. The external broadcast cron catches up on its next run |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met. Next CONTENT-SEO run at about 18:39 |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead (0/3 at 11-29i) | Carried |
