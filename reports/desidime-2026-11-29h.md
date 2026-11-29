# DESIDIME-INGEST tick: 2026-11-29h (about 14:35 IST)

**Result:** **3 new deals pushed LIVE** (`count 3`, ids 17896–17898). One LIVE duplicate had moved on the PDP and was **repriced**: #263 Bosch went from ₹17,416 to ₹17,309. One candidate was rejected for price drift. IndexNow returned **HTTP 200 for 7 URLs**.

## Stage 1

`ingest-desidime.mjs` stage 1 read cards only, with no per-deal pages.

| Step | Count | Note |
|---|---|---|
| Cards discovered | 34 | `/new` plus the homepage |
| Dropped (JUNK, GROCERY or other store) | 16 | |
| Resolved to a product | 16 | Through `visit.desidime.com` to the merchant URL |
| Already in the DB | 8 | Dedup by productId, including null-pid legacy rows |
| In the 24h reject window | 2 | Saffola B0CWLP15LD, KTC monitor B0GDF53VKF |
| Fresh | 6 | 2 skipped in-script: Jiomart McCain (no ld+json) and Instamart eggs (price drift) |
| Fresh Amazon candidates for a PDP read | 4 | |

## Pushed

PDPs were read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`, and the image from `colorImages`. No captcha.

| id | ASIN | Item | Card | PDP | MRP | Off | Stock |
|---|---|---|---|---|---|---|---|
| 17896 | B08216FRDM | CELLO Infuse water bottle set of 3, 800 ml, black | ₹366 | ₹366 | ₹747 | 51% | In stock |
| 17897 | B0BY4VBJD2 | GODOX MoveLink II M1 compact wireless microphone system | ₹3,704 | ₹3,704 | ₹12,990 | 71% | In stock |
| 17898 | B0CP42JSBF | RR Signature Jetta 1200 mm high-speed ceiling fan, mint white | ₹1,423 | ₹1,423 | ₹3,690 | 61% | In stock |

- **Push:** `/admin/deals/bulk` returned 201 with `count 3`, all `created:true`, all `status:live`.
- **Affiliate:** `amazon.in/dp/<ASIN>?tag=ashoksachdev-21`. DesiDime's `desidime01-21` tag was stripped.
- **Copy:** original descriptions dated "checked on Amazon.in on 29 November 2026". No invented specs; the facts come from the PDP titles. The ₹ guard passed, and each image returned 200 on a HEAD request.
- **Prod:** `/cello-infuse-water-bottle-set-of-3-800ml-black-b08216frdm` returns 200.
- **Slugs:** `cello-infuse-water-bottle-set-of-3-800ml-black-b08216frdm`, `godox-movelink-ii-m1-compact-wireless-microphone-system-b0by4vbjd2`, `rr-signature-jetta-1200mm-designer-high-speed-ceiling-fan-mint-white-b0cp42jsbf`.

## LIVE duplicates checked

| id | ASIN / pid | Item | Result |
|---|---|---|---|
| 263 | B0GCNSBMR3 | Bosch 7 kg top-load washing machine | DB had ₹17,416 / ₹24,530 and the card showed ₹16,109. The PDP shows **₹17,309** / ₹24,490 (29% off), in stock. **Repriced** to the PDP figure. The card price did not hold |
| 17895 | B0H7X6PW4B | Amazon Basics neck pillow | Matches ₹301. Unchanged |
| 17884, 17885, 17886, 17887 | B0CST57J4G, B08K49L1P7, B0D4Z3R2GY, B0DH88TT8C | Puma, MILTON, ATTRO ×2 | Match. Unchanged |
| 17893 | IHDHSPY8DVS8ZKTY | DRIVENOVA (Flipkart) | Matches ₹689. Unchanged |
| 17742 | B0GP18J4BT | Sanfe | Stays EXPIRED |

**#263 reprice:** done with `prisma.deal.update`. Price, MRP, discount and image (`61y3kDCxsdL`) were updated, and the title, description and howTo were rewritten with the new ₹ figures. The ₹ guard passed. A `PriceHistory` row was added. The slug was not changed. Prod `/bosch-7-kg-5-star-fully-automatic-top-load-washing-machine-powerwave` returns 200.

## Rejects

Appended to `data/dd-rejected.json` (2,428 keys):

| ASIN | Item | Reason |
|---|---|---|
| B0DQYJLTW2 | Drontika body wash | The card said ₹89 but the PDP says ₹95. That is more than ₹1 of drift |

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the 3 new slugs and the Bosch slug. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 7 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 14:35 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.23s, `/offers` 0.08s, `/blog` 0.55s, `/sitemap.xml` 0.07s, `/feed.xml` 0.11s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,279 / 0 / 0 / 0 | OK, up 3 |
| Newest deal / broadcast cursor | #17898 / 17895 | The cursor is 3 behind because these deals were just pushed. The external broadcast cron catches up on its next run |
| Posts on 11-29 (IST) | 2 / 515 total | OK, rule met. Next CONTENT-SEO run at about 18:39 |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is flapping | Carried |
