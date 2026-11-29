# DESIDIME-INGEST tick: 2026-11-29g (about 12:40 IST)

**Result:** **10 new deals pushed LIVE** (`count 10`, ids 17884–17893): 9 Amazon and 1 Flipkart. Every card price matched the PDP. Three smartwatch/charger cards were rejected because the PDP showed them unavailable. Three LIVE duplicates were re-read and left unchanged. IndexNow returned **HTTP 200 for 13 URLs**.

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count | Note |
|---|---|---|
| Fresh after JUNK / GROCERY filters, `dd-rejected` and the DB dedup (productId, slug suffix, affiliateUrl, which also catches legacy rows with a null productId) | 13 | 12 Amazon, 1 Flipkart |
| Read on the PDP | 13 | |
| Pushed | 10 | |
| Rejected (unavailable) | 3 | |

## Pushed

Amazon deals were checked with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`, and the image from `colorImages`. No captcha. The Flipkart deal was checked against its ld+json `Product.offers` in a Playwright tab.

| id | ASIN / pid | Item | Card | PDP | MRP | Off | Stock |
|---|---|---|---|---|---|---|---|
| 17884 | B0CST57J4G | Puma men's cotton classic printed boxer shorts | ₹500 | ₹500 | ₹999 | 50% | Add-to-cart present |
| 17885 | B08K49L1P7 | MILTON Pro Cook 20 cm triply frying pan with lid | ₹1,316 | ₹1,316 | ₹2,780 | 53% | In stock |
| 17886 | B0D4Z3R2GY | ATTRO Festive Super Cat 2-layer kids lunch box | ₹144 | ₹144 | ₹549 | 74% | In stock |
| 17887 | B0DH88TT8C | ATTRO Savour Dinosaur 3-compartment kids lunch box | ₹247 | ₹247 | ₹649 | 62% | In stock |
| 17888 | B00DUCIK7U | Fossil Decker brown watch | ₹5,397 | ₹5,397 | ₹8,995 | 40% | In stock |
| 17889 | B0FMS2GT7N | Skechers GO Run Consistent running shoes | ₹2,082 | ₹2,082 | ₹4,999 | 58% | Only 2 left |
| 17890 | B0H3P8W2LZ | CELLO Munch Mate lunch box with bag, black | ₹582 | ₹582 | ₹1,349 | 57% | In stock |
| 17891 | B0CYLSBQCR | Pigeon Imperi cast-iron concave tawa 28 cm | ₹781 | ₹781 | ₹2,495 | 69% | In stock |
| 17892 | B0DZ21GNHV | MILTON Flora 1000 insulated casserole 750 ml | ₹206 | ₹206 | ₹430 | 52% | In stock |
| 17893 | IHDHSPY8DVS8ZKTY (Flipkart) | DRIVENOVA D320100N 320 GB 2.5" SATA internal HDD | ₹689 | ₹689 | ₹2,000 | 66% | InStock (ld+json) |

- **Push:** `/admin/deals/bulk` returned 201 with `count 10`, all 10 `created:true`, all `status:live`. A DB read confirms LIVE status, the price, the MRP and the image on each row.
- **Affiliate:** Amazon uses `/dp/ASIN?tag=ashoksachdev-21`. Flipkart uses `/p/itm86bbc1e6eeea1?pid=IHDHSPY8DVS8ZKTY&affid=djhackraj`.
- **Copy:** original descriptions dated "checked on Amazon.in on 29 November 2026" (Flipkart.com for the HDD). No invented specs; the facts come from the PDP titles. The ₹ guard passed, and each image returned 200 on a HEAD request.
- **Prod:** `/fossil-decker-brown-watch-b00ducik7u` and `/drivenova-d320100n-320gb-sata-internal-hard-drive-ihdhspy8dvs8zkty` both return 200.
- **Slugs:** the slug is the product name plus the lowercase ASIN or pid.

## LIVE duplicates checked, left unchanged

| id | Item | DB | PDP |
|---|---|---|---|
| 17874 | PEARLPET Orbit bottles, set of 5 | ₹170 | ₹170 |
| 17879 | Treo Aurelia Lunis dinner set of 18 | ₹987 | ₹987 |
| 17643 | SignoraWare round dinner set, 31 pcs | ₹1,065 | ₹1,065 |
| 17742 | Sanfe (B0GP18J4BT) | EXPIRED | Still unavailable. Stays EXPIRED |

## Rejects

All three were appended to `data/dd-rejected.json` (now 2,425 keys).

| ASIN | Item | Card | Reason |
|---|---|---|---|
| B0CG3NW3D3 | beatXP Vega Neo smartwatch | ₹2,696 | No core price, no add-to-cart |
| B0BBKT37K3 | boAt Xtend smartwatch | ₹1,998 | No core price, no add-to-cart |
| B016LOGVRE | Anker PowerDrive car charger | ₹399 | No core price, no add-to-cart |

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the 10 new slugs. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 13 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 12:45 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.22s, `/offers` 0.09s, `/blog` 0.76s, `/sitemap.xml` 0.06s, `/feed.xml` 0.10s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,274 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17893 (just pushed) / 17883 | OK. #17884–17893 are queued for the external broadcast cron |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met. The 12:39 CONTENT-SEO run had not landed a post when this was read; the next sitemon re-checks it |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is flapping (8/110) | Carried |
