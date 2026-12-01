# DESIDIME-INGEST tick: 2026-12-01g (about 12:32 IST)

**Result:** **10 new deals LIVE** (#18106–#18115): 9 from Amazon and 1 from Flipkart. The bulk push returned `201 count 10`, with all 10 created. IndexNow returned **HTTP 200 for 13 urls** (10 slugs plus 3 hubs). All 10 pages return 200 on prod.

## Discovery

| Step | Result |
|---|---|
| Stage 1 (`/new` + homepage cards, no per-deal fetch) | First run hit a transient Cloudflare "Just a moment..." page on `/new` (0 cards, 5,576 bytes). Rerun got 200 (390,494 bytes) with no script change: 33 cards |
| Dropped: JUNK/GROCERY filters or a non-product store | 15 (incl. a Bajaj Play Store cashback offer and an Amazon Pay rewards offer) |
| Resolved to a product (`visit.desidime.com` → merchant URL) | 16 |
| Already in the DB | 3 |
| Rejected within the last 24 h | 2 |
| Fresh candidates | 11 |
| PDP verify → dedup → push | 10 passed, 1 rejected for price drift |

## Pushed (10)

| # | Deal | Price | MRP | Verify |
|---|---|---|---|---|
| 18106–18115 | ComfyHug hot/cold gel pack, pack of 2 (`B0GC64WL65`) | ₹110 | ₹599 (82% off) | Playwright PDP: `.a-price-whole`, `.basisPrice`, in stock, add to cart present |
| | Alan Jones women's fluffy fleece full-zip jacket (`B0CN3FYS9Y`) | ₹848 | ₹2,999 (72% off) | Same; `#availability` empty (apparel) but add to cart present |
| | WD-40 multipurpose spray (`B07FCHCQCW`) | ₹379 | ₹485 (22% off) | Same checks |
| | Flexnest adjustable foldable gym bench, 250 kg (`B0D941VNH5`) | ₹4,998 | ₹10,989 (55% off) | Same checks |
| | Duracell 1616 coin battery, pack of 5 (`B0BPGW19YN`) | ₹70 | none | PDP shows no M.R.P. (card claimed ₹500), so MRP omitted |
| | HP 240 Bluetooth mouse (`B09KBJK9LK`) | ₹699 | ₹1,697 (59% off) | Same checks |
| | Fixderma Shadow invisible serum sunscreen SPF 50+ (`B0DRY7KWQG`) | ₹380 | ₹475 (20% off) | Same checks |
| | Amazon Brand Symbol girls puffer jacket (`B0F8VQHZZB`) | ₹759 | ₹2,999 (75% off) | Same checks |
| | Wipro Garnet 10W B22 LED bulb (`B0BR3VKC3F`) | ₹69 | ₹250 (72% off) | Same checks |
| | Portronics Ping U USB wireless doorbell, 38 tunes (`EBLHRSS9ZYRUTNHX`) | ₹449 | ₹999 (55% off) | Flipkart productLd: `livePrice` 449 = card, `verify: ok` |

- **Affiliate links:**
  - Amazon: `/dp/ASIN?tag=ashoksachdev-21`
  - Flipkart: `/p/itm…?pid=…&affid=djhackraj`, with DesiDime's `salescueli` affid and `affExtParam1/2` stripped
- **Dedup:** none of the 10 matched an existing row by `productId`, by `affiliateUrl` containing the id, or by `slug` containing the lowercase id (covers legacy null-productId rows), and none was in `tg-multi-seen.json`.
- **Images:** `#landingImage` ids on `m.media-amazon.com` (bundle suffix stripped on the gel pack) and `rukmini1.flixcart.com`; dry run HEAD 200 on all 10.
- **₹ guard:** every ₹ in title/description/steps equals price or MRP (script-enforced before POST).

## Already in DB (no change)

| Card | Our row | Result |
|---|---|---|
| Kamiliant trolley set (`B0GSWN8RHX`), card ₹4,878 | #18100 ₹5,419 | PDP 5,419; card was a bank-offer price. No reprice |
| Lakme primer (`B01GT8JSH2`), card ₹360 | #18089 ₹355 | PDP 355. No reprice |
| Smart & Handsome face wash (`B0B4GYZ4FR`) | #3262 ₹137 | Same price |

## Rejected

| Card | Reason |
|---|---|
| Lifelong air purifier (`B0FRG6HCBD`) | Price drift again: card ₹8,949, PDP ₹8,999 (bank offer). Now written to `dd-rejected.json` so the 24 h filter catches it |
| X card-check offer, Senco silver on Instamart | Rejected within the last 24 h |

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (10 slugs): **HTTP 200, 13 urls** |
| Sitemap | ISR, at most 30 min stale. New deals are outside the top-100 index set, so noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,492 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18115 (this tick); cursor 18105. The external broadcast cron will pick up #18106–#18115 on its next run | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The og:image thumb-id fallback recovered 20 of 35 ids in ingest 12-01f.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
