# DESIDIME-INGEST tick: 2026-12-01j (about 18:35 IST)

**Result:** **1 new deal LIVE** (#18166, Amazon) and **2 reprices** (#16463, #50). The bulk push returned `201 count 1`, created. IndexNow returned **HTTP 200 for 6 urls** (3 slugs plus 3 hubs). Prod spot-check: the Lavie wallet and MILTON lunch box pages return 200.

## Discovery

| Step | Result |
|---|---|
| Stage 1 | `/new` **flapped once** (5,576-byte page, 0 cards), recovered on retry; `/new` plus the homepage: **34 cards** |
| Dropped: JUNK/GROCERY filters, other non-product | 11 |
| Unresolved Buy Now | 4 (Bajaj cashback, Halim seeds, Spigen ArcPack, Galaxy Buds 4 Pro) |
| Resolved to a product | 19 |
| Already in the DB | 4 (re-verified below) |
| Rejected within the last 24 h | 5 (GOLWYN, Mivi H880, Mivi Sonic 800, Senco silver, X card-check) |
| Fresh candidates | 10 → 1 passed, 9 rejected |

## Pushed (1)

| # | Deal | Price | MRP | Verify |
|---|---|---|---|---|
| 18166 | Lavie women's Sacy zip-around wallet, S Coffee (`B0F13ZFVVX`) | ₹559 | ₹1,799 (69% off) | Playwright Amazon tab: `.a-price-whole` in `#corePriceDisplay` 559, M.R.P. ₹1,799, in stock, add to cart present, no clip coupon |

- **Affiliate:** `/dp/B0F13ZFVVX?tag=ashoksachdev-21` (DesiDime tag `desidime01-21` stripped).
- **Dedup:** no DB match by `productId`, by `affiliateUrl` containing the ASIN, or by `slug` containing the lowercase ASIN.
- **Image:** `#landingImage` `data-old-hires` on `m.media-amazon.com` (landing colour S Coffee), dry run HEAD 200.
- **Copy:** an unverified feature claim (card slots / coin pocket) was cut before push; only PDP facts kept.
- **₹ guard:** every ₹ equals price or MRP (script-enforced). Id #18166 read back from the DB (the bulk response returns null ids).

## Repriced (2)

| # | Deal | Was | Now |
|---|---|---|---|
| 16463 | MILTON Graze big lunch box (`B0DHCY8WP6`) | ₹315 / ₹805 (61%) | ₹541 / ₹690 (22% off). Price went **up** |
| 50 | Pigeon 2-slice auto pop-up toaster, 750 W (`B06XPYRWV5`) | ₹969, MRP null | ₹1,294 / ₹1,795 (28% off). Price went **up** |

- Title, description and steps fully rewritten (#50's old title/description were the raw listing name with stale ₹969; the slug's legacy `rs-919` tail is kept so the URL does not 404). ₹/% guard passed. A `PriceHistory` row was written for each. Slugs and affiliate URLs unchanged.

## Repost re-verified (no change)

| # | Deal | PDP | DB |
|---|---|---|---|
| 14952 | Activa 15 L geyser (`B086374DS9`) | ₹3,699 / ₹6,990, in stock | Already correct |
| 8966 | Amazon Basics sandwich maker (`B0GVKJTS9L`) | Verified in 12-01i | Already correct |

## Rejected

| Candidate | Reason |
|---|---|
| Wacom Intuos CTL-4100 (`B07BFG8MPM`) | Price drift: card ₹3,548, PDP ₹3,850 |
| Smartivity telescope (`B08P5RY73H`) | Price drift: card ₹663, PDP ₹697, plus a clip coupon |
| REEBOK women's running shoes, Flipkart (`SHOGUEHU6BZFYXF8`) | ld+json OutOfStock (price ₹1,199 matched) |
| NIKE Air Max Fusion women, Flipkart (`SHOHFH4WAQVA5BEY`) | OutOfStock (₹2,997 matched) |
| REEBOK men's shorts, Flipkart (`SRTGN9ZXTMBM9SAW`) | OutOfStock (₹600 matched) |
| NIKE men's t-shirt, Flipkart (`TSHHCTZFYGAHTD5V`) | OutOfStock (₹1,248 matched) |
| Croma AK5705 hand blender (`/p/318391`) | Price drift: card ₹3,749, live ₹3,999 / MRP ₹5,500 (rendered page; cross-origin fetch gave status only) |
| Digihaat Zenith Trove serum | No ld+json, price unverifiable |
| Zepto Dmb gulab jamun | Grocery |

The 2 Amazon drift rejects were added to `data/dd-rejected.json` (keyed by ASIN, `Date.now()`): 2,496 → 2,498 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (3 slugs: 1 new + 2 repriced): **HTTP 200, 6 urls** |
| Sitemap | ISR, at most 30 min stale. These deals are outside the top-100 index set, so noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,543 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18166 (this tick); cursor 18165. External cron picks up #18166 next run | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- DesiDime `/new` flapped again this tick (0 cards on first fetch), recovered on retry. Watch, no action.
- The IFS redirector flaps after about 9 requests. The thumb-id fallback mapped 7 of 18 in ingest 12-01i.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
