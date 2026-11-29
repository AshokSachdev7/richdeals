# DESIDIME-INGEST tick: 2026-11-30c (about 04:28 IST)

**Result:** **0 new deals.** DesiDime `/new` and its homepage show the same 16 product cards as in 11-30b, and every card price is unchanged. Nothing was pushed, so there was no `/admin/deals/bulk` call and no IndexNow ping.

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count |
|---|---|
| Cards discovered | 33 |
| Dropped (JUNK, GROCERY, unsupported store) | 16 |
| Resolved to a single product | 16 |
| Already in DB | 13 |
| In the 24h reject window | 3 |
| Fresh | **0** |

## Already in DB (13)

- **Pushed in 11-30b:** #17945 Lenovo M220 B0FZDMGLXV ₹1,806, #17946 ZEBRONICS ACCFV6KZNXHNEGAE ₹7,999, #17947 ASICS B0G2X4H8LZ ₹4,700, #17948 Crompton B0B6FGCZ2M (card ₹1,736 is HDFC CC only; DB ₹1,785 per PDP), #17949 GIVA 13123870 ₹1,104, #17950 GIVA 25953740 ₹679.
- **Earlier rows:** Skechers B0FD9R92Q7 ₹419, Nintendo B01N7RUZ49 ₹1,460, Casio B0DCNLS913 ₹13,797, Lakme B0C46JRX14 ₹186, Bose B0FDLD34V5 ₹9,900, Dollar Bigboss B0CSYKLNF3 ₹277 (#17911 stays EXPIRED, no price block or add-to-cart on the PDP in 11-30b), NIRLON B0BV2S3TNX ₹2,419.

These card prices match 11-30b exactly, and those rows were verified on their PDPs about 2 hours ago. The repost rule applies when the price moves, and none did, so no PDPs were read again.

## Rejects and skips

- **24h reject window (3):** Bepure B1 air purifier B0B2RTC5CT ₹3,150, RR Signature Neoair fan B0FC2NZ8PC ₹1,407 and Instamart Lava Bold N2 ₹9,999. The same three were held in 11-30b.

## Freshness

No batch, so there was nothing to ping. The sitemap and `llms.txt` are unchanged.

## CEO audit (about 04:28 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.21s, `/offers` 0.11s, `/blog` 0.51s, `/sitemap.xml` 0.09s, `/feed.xml` 0.09s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,335 / 470 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17955 (92 min old) / 17955 | OK, caught up. Overnight lull |
| Posts | 516 total, 0 coverless, 0 SEO-less, 1 on 11-30 (IST) | OK. The 06:39 CONTENT-SEO tick covers the second post |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots (due 11-30). #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead | Carried |
