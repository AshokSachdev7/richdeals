# DESIDIME-INGEST tick: 2026-12-03a (about 03:50 IST)

**Result:** **2 new deals pushed LIVE** (#18282, #18283). Both are Amazon. Each price was checked on the product page in the logged-in Playwright tab. Bulk push returned 201 with count 2. IndexNow: **HTTP 200** (5 URLs).

## Stage 1

The stage-1 counts (cards, filtered, resolved, dups) were not recorded this tick. Known: 2 candidates accepted after verification. `data/dd-rejected.json` has no new entries from this tick; the newest entries are from 00:29 IST, written by the previous run.

## Pushed

| # | Deal | ID | Price | MRP (off) |
|---|---|---|---|---|
| 1 | [Livzing Study Table with Storage (Black & White)](https://richdeals.in/livzing-study-table-storage-black-white-b0dt9mtd29) B0DT9MTD29 | #18282 | ₹2,999 | ₹7,999 (63%) |
| 2 | [AGARO Car Vacuum Cleaner 12V 106W (Black)](https://richdeals.in/agaro-car-vacuum-cleaner-12v-106w-black-b09v5kkstn) B09V5KKSTN | #18283 | ₹1,147 | ₹2,290 (50%) |

How they were verified:
- Price: `.a-price-whole` in `#corePriceDisplay` matched the card price.
- MRP: read from `#centerCol`.
- Stock: `#availability` checked and add-to-cart present.
- Affiliate link: `tag=ashoksachdev-21` on `/dp/ASIN`. DesiDime's `desidime01-21` tag was stripped.
- Images: `m.media-amazon.com` hiRes files.
- Dedup before push: 0 matching rows by productId, by `affiliateUrl` containing the ASIN, or by slug containing the ASIN.
- After push:
  - Readback: exactly 1 LIVE row per product, at the prices above.
  - Both prod pages return 200.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (2 slugs + 3 hub URLs): **HTTP 200 for 5 urls** |
| Sitemap | ISR, at most 30 min stale. These deals are not in the top-100 pin set, so they are left out of the deals sitemap and served `noindex,follow` by design |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit (about 03:53 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,658 / 0 / 473 before push (about 17,660 LIVE after) | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18283 / 18279. The external broadcast cron catches up on its next run | OK |
| Posts | 521, 0 coverless, 0 seo-less. 12-01 IST = 2. 12-02 IST = 2. 12-03 IST = 0 so far (CONTENT-SEO slot about 06:39 IST) | OK |
| Session crons | 9/9 | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- 82 top-100 pins reach 7 days of `priceValidUntil` on 12-06. Reprice them with PriceHistory rows before then.
- IFS redirector flapping. The thumb-id fallback finds Amazon only.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- Tooling: the `reticle` MCP server failed to connect. It is not used by any cron.
