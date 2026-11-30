# DESIDIME-INGEST tick: 2026-11-30d (about 06:28 IST)

**Result:** **0 new deals.** DesiDime `/new` and its homepage show the same 16 product cards as in 11-30c, and every card price is unchanged. Nothing was pushed, so there was no `/admin/deals/bulk` call and no IndexNow ping.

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

Same 13 rows and same card prices as 11-30b and 11-30c: Lenovo M220 B0FZDMGLXV ₹1,806, ZEBRONICS ACCFV6KZNXHNEGAE ₹7,999, ASICS B0G2X4H8LZ ₹4,700, Crompton B0B6FGCZ2M ₹1,736 (HDFC CC only; DB ₹1,785 per PDP), GIVA 13123870 ₹1,104, GIVA 25953740 ₹679, Skechers B0FD9R92Q7 ₹419, Nintendo B01N7RUZ49 ₹1,460, Casio B0DCNLS913 ₹13,797, Lakme B0C46JRX14 ₹186, Bose B0FDLD34V5 ₹9,900, Dollar Bigboss B0CSYKLNF3 ₹277 (#17911 stays EXPIRED), NIRLON B0BV2S3TNX ₹2,419.

No card price moved, so the repost rule did not trigger and no PDPs were read again.

## Rejects and skips

- **24h reject window (3):** Bepure B1 B0B2RTC5CT ₹3,150, RR Signature Neoair B0FC2NZ8PC ₹1,407 and Instamart Lava Bold N2 ₹9,999. Same three as 11-30b and 11-30c.

## Freshness

No batch, so there was nothing to ping. The sitemap and `llms.txt` are unchanged.

## CEO audit (about 06:28 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.70s, `/offers` 0.09s, `/blog` 0.74s, `/sitemap.xml` 0.08s, `/feed.xml` 0.10s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,332 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17955 (212 min old) | OK. Overnight lull, 4 sources in a row found 0 new |
| Posts | 516 total, 0 coverless, 0 SEO-less, 1 on 11-30 (IST) | OK. The 06:39 CONTENT-SEO tick covers the second post |
| Unpushed commits | 0 before this report | OK |
| Still open | Deals sitemap child pre-swap ISR copy (07:07 SITEMON re-checks). #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead | Carried |
