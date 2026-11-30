# DESIDIME-INGEST tick: 2026-11-30e (about 08:30 IST)

**Result:** **6 new deals LIVE** (#17956 to #17961, HTTP 201, count 6, all `created:true`), **1 reprice** (#9038). IndexNow returned **HTTP 200** for both batches: 9 urls, then 4 urls.

## Stage 1 (`ingest-desidime.mjs`, cards only)

- Discovery: `/new` gave 20 cards. **The homepage gave 0 cards** (`WARN https://www.desidime.com/ gave 0 cards (5567 bytes)`, a thin or blocked response), so only `/new` contributed. In 11-30d the two pages gave 33 cards combined.
- 3 dropped by the JUNK filter or for an unresolved visit link: Skechers and Ninja (pro links unresolved), Pepe Jeans sitewide sale, and a "40% off everything" promo.
- 13 resolved to products. 3 were already in the DB and 0 were in the 24h reject window, so **10 were written as fresh**.

| # | ASIN | Product | Price | MRP | Off | PDP check |
|---|---|---|---|---|---|---|
| 17956 | B0CPVSKLK1 | ILIFE A30 LiDAR robot vacuum and mop | ₹16,999 | ₹59,999 | 72% | In stock, add-to-cart present |
| 17957 | B0CL6Y79VG | Arrow men's cotton sweatshirt | ₹1,119 | ₹2,799 | 60% | In stock (1 left) |
| 17958 | B0CYT32BY6 | ASICS Patriot 13 running shoes | ₹2,749 | ₹5,499 | 50% | In stock |
| 17959 | B097YR2RCV | Samsung Galaxy Watch 3 45mm | ₹8,629 | ₹39,490 | 78% | In stock. No hiRes image on the PDP, so the image was built from id `41Si0+QMpkS` `._SL1500_` |
| 17960 | B0DBZZDBZF | ATTRO Oxy 1000ml bottle | ₹137 | ₹399 | 66% | In stock |
| 17961 | B0BJPVVVRN | ZEBRONICS Juke Bar 100A | ₹1,170 | null | n/a | In stock (2 left). MRP set to null because the listed discount (87%) would trip the ≥80% guard |

All 6 are Amazon with `?tag=ashoksachdev-21` on `/dp/ASIN`. Dedup against the live DB by productId, slug substring and affiliateUrl substring (this covers null-pid legacy rows) returned 0 hits for all of them.

## Already in DB (3)

| Row | ASIN | Card | DB before | PDP now | Action |
|---|---|---|---|---|---|
| #9038 | B0H3CC4K48 RR OPUL AIR fan | ₹3,252 | ₹3,376 | **₹3,252**, in stock | **Repriced** to ₹3,252 (59% off). Description ₹ updated, PriceHistory row written, IndexNow 200 |
| #5288 | B0FWY81CXR Ninja AF300IN | ₹9,999 | ₹9,999 | n/a | Matches. No change |
| #17944 | B0CXL4FQBK Sony ULT Field 1 | ₹5,910 | ₹7,900 | **₹7,900**, in stock | DB is correct. The card price was after a bank or coupon discount. No change |

## Rejects and skips

| Item | Reason |
|---|---|
| Airasia flight sale, Pcloud | Not products (`no-ld-json`) |
| BenQ GW 24" (Flipkart MONHQDGZWPDQDSHQ, card ₹7,598) | Price drift, caught by productLd in the script |
| Go24 pexpo bottle B0C9TPMTPZ | Card ₹207 vs PDP ₹231. Drift, added to `dd-rejected.json` (`Date.now()`) |

## Freshness

| Batch | Command | Result |
|---|---|---|
| 6 new slugs | `indexnow-ping.mjs <6 slugs>` | HTTP 200, 9 urls (6 slugs plus 3 hubs) |
| #9038 reprice | `indexnow-ping.mjs <slug>` | HTTP 200, 4 urls |

The sitemap is ISR (30 min), and the new rows are outside the top-100 index set by design. `llms.txt` is force-dynamic, so it carries the batch immediately.

## CEO audit (about 08:30 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.20s, `/offers` 0.08s, `/blog` 0.64s, `/sitemap.xml` 0.05s, `/feed.xml` 0.07s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,338 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17961 (2 min old) | OK. Overnight lull broken by this tick |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| DesiDime homepage | 0 cards this sweep | Watch. If it repeats next tick, the homepage parser or the fetch needs a look |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead | Carried |
