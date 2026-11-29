# DESIDIME-INGEST tick: 2026-11-30b (about 02:30 IST)

**Result:** **6 new deals pushed live** (#17945–17950: 3 Amazon, 1 Flipkart, 2 Myntra). Each price was verified at its source. `/admin/deals/bulk` returned 201 with `count:6`, all `created:true`. IndexNow returned **HTTP 200** (9 URLs).

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count |
|---|---|
| Cards discovered (`/new` + homepage) | 33 |
| Dropped (JUNK / GROCERY / store not handled) | 16 |
| Resolved to a product (`visit.desidime.com` → merchant) | 16 |
| Already in DB | 7 |
| In the 24h reject window | 3 |
| Fresh | 6 |

## Pushed

| id | pid | Store | Item | Price | MRP | Off | Verify |
|---|---|---|---|---|---|---|---|
| 17945 | B0FZDMGLXV | Amazon | Lenovo Legion M220 Wireless RGB Gaming Mouse | ₹1,806 | ₹4,090 | 56% | Amazon PDP: in stock, add-to-cart present |
| 17946 | ACCFV6KZNXHNEGAE | Flipkart | ZEBRONICS Juke Bar 9700 Pro 525W 5.1CH Dolby Atmos soundbar | ₹7,999 | ₹45,999 | 83% | ld+json price, InStock |
| 17947 | B0G2X4H8LZ | Amazon | ASICS Hyper Speed 6 men's running shoes | ₹4,700 | ₹9,999 | 53% | Amazon PDP: 5 left, add-to-cart present |
| 17948 | B0B6FGCZ2M | Amazon | Crompton 25W 5m Pink LED Strip Light, 300 LEDs (Pack of 10) | ₹1,785 | ₹8,990 | 80% | Amazon PDP: 1 left, add-to-cart present |
| 17949 | 13123870 | Myntra | GIVA 925 Silver Zircon Leaf Adjustable Ring | ₹1,104 | ₹5,999 | 82% | ld+json price, InStock |
| 17950 | 25953740 | Myntra | GIVA 925 Silver Zircon Queen of Venus Ring | ₹679 | ₹3,999 | 83% | ld+json price, InStock |

- **Crompton:** the DesiDime card said ₹1,736, which is the price only after an HDFC credit card offer. The PDP shows ₹1,785, so the deal was pushed at ₹1,785, and the bank offer is mentioned in `couponNote` only. The title, description and how-to steps quote only the price and the MRP, so the schema and the visible copy agree (the ₹ guard passed).
- **Crompton image:** the card's image was wrong (a Samsung Wallet banner), so the PDP landing image is used instead.
- **ZEBRONICS MRP:** the ₹45,999 is the MRP Flipkart lists. It was kept because ld+json confirmed the ₹7,999 price.
- **Affiliate links:**
  - Amazon: `?tag=ashoksachdev-21`, with the source tag `desidime01-21` stripped.
  - Flipkart: `pid` plus `affid=djhackraj`, with `salescueli` and `affExtParam*` stripped.
  - Myntra: InRDeals `inr678975705`.
- **Dedup:** all 6 pids were checked with Prisma against productId (case-insensitive), the slug suffix and `affiliateUrl contains`. No matches, so no legacy rows were missed.
- **Images:** every image returned 200 on a HEAD request before the push. Amazon images are `m.media-amazon.com` `_SL1500_` landing images, the Flipkart image is `rukmini1.flixcart.com`, and the Myntra images are `assets.myntassets.com`.
- **Copy:** the description specs come only from the merchant listing titles. Nothing was invented.

## Already in DB (7)

Skechers B0FD9R92Q7 ₹419, Nintendo B01N7RUZ49 ₹1,460, Casio B0DCNLS913 ₹13,797, Lakme B0C46JRX14 ₹186, Bose B0FDLD34V5 ₹9,900, Dollar Bigboss B0CSYKLNF3 ₹277, NIRLON B0BV2S3TNX ₹2,419. All of these card prices match the DB rows that were verified or repriced in 11-30a.

- **Dollar Bigboss (#17911):** the PDP was read again. It has no price block and no add-to-cart, so the row **stays EXPIRED** even though DesiDime still shows ₹277.

## Rejects and skips

- **24h reject window (3):** B0B2RTC5CT Bepure, B0FC2NZ8PC RR fan, Instamart Lava d03f27754922.
- No new drift rejects this tick.

## Freshness

- **IndexNow:** `indexnow-ping.mjs <6 slugs>` returned **HTTP 200** for 9 URLs (the 6 slugs plus `/`, `/offers` and `/sitemap.xml`).
- **Prod:** all 6 deal pages return 200.
- **Sitemap:** the deals child is top-100 only, by design.
- **llms.txt:** generated on each request.

## CEO audit (about 02:30 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.16s, `/offers` 0.09s, `/blog` 0.58s, `/sitemap.xml` 0.06s, `/feed.xml` 0.10s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,330 / 470 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17950 (0 min old) / 17944 | OK. The external broadcast cron picks up the 6 new rows |
| Posts | 516 total, 0 coverless, 0 SEO-less, 1 on 11-30 (IST) | OK. The 06:39 CONTENT-SEO tick covers the second post |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots (due 11-30). #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead | Carried |
