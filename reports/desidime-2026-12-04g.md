# DESIDIME tick — 2026-12-04g (~12:26 IST)

**Result:** Stage 1 cards only (no per-deal pages). **5 new deals pushed LIVE, #18370 to #18374** (4 Amazon, 1 Purplle). The bulk push returned 201 with count 5, and every row came back `created:true`. Read-back confirms all 5 are LIVE with the price and MRP that were pushed. **IndexNow returned HTTP 200 for 8 URLs** (5 slugs plus 3 hub URLs).

## Funnel

| Stage | Count |
|---|---|
| Cards discovered (`/new` + homepage) | 34 |
| Dropped: JUNK, GROCERY or other-store filter | 18 |
| Resolved to a merchant product | 14 |
| Already in the DB (pid) | 1 (#18007) |
| Rejected in the last 24h (`dd-rejected.json`) | 2 |
| Fresh | 11 |
| Stage-1 skips (non-Amazon productLd fail) | 6 |
| Amazon PDP check in the Playwright tab | 4, all PASS |
| Pushed | **5** |

## Pushed

| Deal | Store | pid | ₹ / MRP | Verify | Affiliate |
|---|---|---|---|---|---|
| #18370 RR Signature 400mm Zello Pedestal Stand Fan (2-yr warranty) | Amazon | B0D9WB3C3M | 1,986 / 3,940 (-50%) | `#corePriceDisplay`, in stock, add-to-cart present | `?tag=ashoksachdev-21` |
| #18371 i-Blason Halo Clear Case, iPhone 13 Pro Max | Amazon | B09D2ZH5HL | 100 / 2,000 (-95%) | Price matches, add-to-cart present (`#availability` was empty) | `?tag=ashoksachdev-21` |
| #18372 Biosoft Roll-On Wax Heater (100ml refills) | Amazon | B08F55R4HD | 1,224 / 1,700 (-28%) | In stock, add-to-cart present | `?tag=ashoksachdev-21` |
| #18373 Amazon Brand Solimo 2000/1000W Room Heater with thermostat | Amazon | B07VX71FZP | 1,099 / 2,000 (-45%) | In stock, add-to-cart present | `?tag=ashoksachdev-21` |
| #18374 DERMDOC SPF 50 Ultra Light Daily Glow Sunscreen 70g | Purplle | edff4a95628b | 266 / 350 (-24%) | productLd: price within ±₹1, InStock | Cuelinks |

None of the 4 Amazon PDPs showed a clip coupon. Each title's ₹ matches its numeric price.

## Dup re-verify

| Deal | pid | DB ₹ | PDP ₹ | Action |
|---|---|---|---|---|
| #18007 Kenstar Jacuzzi Neo 5.5L | B07TPWV4ZZ | 3,099 | 3,099 (MRP 7,990), in stock | Unchanged. |

## Rejected / skipped

- Stage-1 productLd failures, all skipped:
  - Price drift: JBL, Realme and OnePlus (Myntra); Peter England (Flipkart).
  - No ld+json: Dot&Key, Fast&Up.
- No Amazon rejects, so nothing was added to `dd-rejected.json` (2,623 keys).

## CEO audit (~12:30 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,752 / 0 / 472 | OK (+5 LIVE) |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18374, 1 min old | OK |
| Posts | 525, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30 to 12-04 = 2 each | OK. CONTENT-SEO runs at 12:39. |
| Crons | 9/9 (CronList matches the roster) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins and write PriceHistory rows: 4 pins pass 7 days on 12-05, 82 on 12-06.**
- The IFS 10:53 tick did not ship. The 12:53 IFS cron covers it.
- The IFS redirector is dead. The thumb-id fallback only works for Amazon.
- Only about 6 of the 13 Telegram groups are active.
- `affiliate()` nulls DesiDime Flipkart `/a/p/b?pid=` URLs.
- #2012 has a broken Flipkart URL (it is un-pinned and noindex).
- Prod has no REVALIDATE_SECRET. Adding one touches credentials, so it is the owner's call.
