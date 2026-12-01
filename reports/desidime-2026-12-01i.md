# DESIDIME-INGEST tick: 2026-12-01i (about 16:15 IST)

**Result:** **5 new deals LIVE** (#18148–#18152). The bulk push returned `201 count 5`, all 5 created. IndexNow returned **HTTP 200 for 8 urls** (5 slugs plus 3 hubs). Prod spot-check: the socks and dust-bag pages return 200. No reprices.

## Discovery

| Step | Result |
|---|---|
| Stage 1 | `/new` **loaded again** (no Cloudflare challenge) plus the homepage: **35 cards** |
| Dropped: JUNK/GROCERY filters, app promos, other non-product | 13 (Paytm / PayZapp / HDFC app promos among them) |
| Resolved to a product | 16 |
| Already in the DB | 2 (Havells Ambrose #2882, Amazon Basics sandwich maker #8966) |
| Rejected within the last 24 h | 3 (Mivi H880, Senco silver, X card-check) |
| Fresh candidates | 11 (2 failed stage-1 ld+json verify, 9 Amazon to the browser) |
| Amazon PDP verify → dedup → push | 5 passed, 4 rejected for drift; 0 dedup hits |

## Pushed (5)

| # | Deal | Price | MRP | Verify |
|---|---|---|---|---|
| 18148 | Men's ankle-length cotton socks, pack of 5 (`B092269QR8`) | ₹279 | ₹999 (72% off) | Playwright PDP: `.a-price-whole` in `#corePriceDisplay` 279, `.basisPrice` ₹999, in stock, add to cart present |
| 18149 | Mankind Health OK multivitamin (`B09P8Q1936`) | ₹173 | ₹293 (41% off) | Same checks. Card MRP ₹330 replaced by PDP ₹293 |
| 18150 | Thymol / menthol / camphor crystals combo (`B097DTQBB5`) | ₹489 | ₹897 (45% off) | Same checks |
| 18151 | VMTC foam cannon nozzle for Karcher (`B07P6WM6GQ`) | ₹999 | ₹1,999 (50% off) | Same checks |
| 18152 | VMTC fleece dust bags for Karcher WD4–WD6 (`B07H98FTN3`) | ₹899 | ₹1,499 (40% off) | Same checks. Card had no MRP; ₹1,499 from PDP |

- **Affiliate:** `/dp/ASIN?tag=ashoksachdev-21` on every row (DesiDime tag `desidime01-21` stripped).
- **Dedup:** none of the 5 matched an existing row by `productId`, by `affiliateUrl` containing the ASIN, or by `slug` containing the lowercase ASIN (covers legacy null-productId rows).
- **Images:** card images were slug-like or wrong (the Vergo card carried a Samsung wallet image), so every image is the ASIN's own `#landingImage` on `m.media-amazon.com`; dry run HEAD 200 on all 5.
- **₹ guard:** every ₹ in title/description/steps equals price or MRP (script-enforced before POST).
- **IDs:** the bulk response returns null ids; #18148–#18152 read back from the DB.

## Repost re-verified (no change)

| # | Deal | Card | PDP | DB |
|---|---|---|---|---|
| 8966 | Amazon Basics 2-slice sandwich maker (`B0GVKJTS9L`) | ₹768 | ₹791 / MRP ₹3,545, in stock | ₹791 / ₹3,545, already correct |
| 2882 | Havells Ambrose fan (`B0BHJCC4S5`) | ₹2,490 | (repriced in tg-monitor 12-01p) | ₹2,490 |

## Rejected

| Card | Reason |
|---|---|
| HealthyHey Vitamin K2 (`B07P7FZKD1`) | Price drift: card ₹749, PDP ₹854 |
| KARCHER WD 3 SV vacuum (`B09MD8DBY6`) | Price drift: card ₹6,628, PDP ₹7,199 (card likely a bank-offer price) |
| Vergo Transform Prime chair (`B0C3Z81571`) | Price drift: card ₹7,908, PDP ₹8,590 |
| GOLWYN airtight containers (`B0B2S9LCN7`) | Price drift: card ₹383, PDP ₹425 |
| Gwalia, Flipkart | Stage 1 ld+json: not InStock |
| Mivi Fort Sonic 800 | Stage 1 ld+json: card ₹7,439, live ₹7,999 |

The 4 Amazon drift rejects were added to `data/dd-rejected.json` (keyed by ASIN, `Date.now()`), so they are skipped for 24 h.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (5 slugs): **HTTP 200, 8 urls** |
| Sitemap | ISR, at most 30 min stale. New deals are outside the top-100 index set, so noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,529 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18152 (this tick); cursor 18147. The external broadcast cron will pick up #18148–#18152 on its next run | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- DesiDime `/new` recovered this tick (was Cloudflare-blocked at 12-01h). Watch, no action.
- The IFS redirector is dead. The thumb-id fallback recovered 24 of 35 ids in ingest 12-01h.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
