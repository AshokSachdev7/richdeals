# DESIDIME-INGEST tick: 2026-11-30f (about 10:31 IST)

**Result:** **7 new deals LIVE** (#17967 to #17973). The push returned HTTP 201 with count 7, and all 7 rows came back `created:true`. IndexNow returned **HTTP 200 for 10 urls** (7 slugs plus 3 hubs). There were 2 duplicates, whose DB prices still match the PDP. 2 cards were rejected for price drift and 1 was unavailable.

## Stage 1 (`ingest-desidime.mjs`, cards only, no per-deal pages)

| Step | Count |
|---|---|
| Cards discovered (`/new` plus homepage) | 34 (20 last tick, so the homepage has recovered) |
| JUNK, GROCERY or other-store dropped | 17 |
| Resolved to a single product (visit.desidime.com, then the merchant URL) | 15 |
| Already in DB | 2 |
| Rejected in the last 24h, skipped | 2 (B0FC2NZ8PC RR NeoAir fan ₹1,407; Instamart Lava Bold N2 ₹9,999) |
| Fresh candidates | 11 (10 Amazon, 1 Flipkart) |

The Flipkart candidate FLRGRFDXSFFZYZKD (Chiroti Rawa ₹13) was out of stock per productLd and was dropped in stage 1.

## Amazon PDP verification (logged-in Playwright tab, same-origin fetch)

Each PDP was read as follows:
- Price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- MRP: `M.R.P.: ₹X` in the `#centerCol` text
- Stock: `#availability` plus `#add-to-cart-button`
- Image: the `colorImages` hiRes keyed by `landingAsinColor`

| ID | ASIN | Product | Card | PDP | M.R.P. | Off | Stock |
|---|---|---|---|---|---|---|---|
| #17967 | B0C9CZG3M5 | Reebok Stride Runner men's running shoes (Classic Maroon) | ₹1,049 | ₹1,049 | ₹2,499 | 58% | Add-to-cart present |
| #17968 | B0F638N9SX | adidas Air-Glowrun men's running shoes (Blue/White/Red) | ₹1,439 | ₹1,439 | ₹3,999 | 64% | Only 1 left |
| #17969 | B0H41CC25D | Caprese Donald medium sling bag (Burgundy) | ₹699 | ₹699 | ₹3,299 | 79% | In stock |
| #17970 | B0HFKS64QN | Sovely digital finger tally counter | ₹149 | ₹149 | ₹265 | 44% | In stock |
| #17971 | B0CVQGYX3L | Tommy Hilfiger Berlin 77cm hard luggage (Grey) | ₹4,997 | ₹4,997 | ₹11,999 | 58% | In stock |
| #17972 | B0FFHHSC4H | GAP men's T-shirt (Olive) | ₹539 | ₹539 | ₹1,799 | 70% | In stock |
| #17973 | B0GSQLMQTD | Tommy Hilfiger men's T-shirt (Bahama Green) | ₹1,250 | ₹1,250 | ₹2,499 | 50% | In stock |

- **Sovely MRP:** the `a-text-price` element showed ₹18.72, which is a per-unit rate. The MRP of ₹265 was taken from the `#centerCol` M.R.P. line instead.
- **Sovely image:** its `landingAsinColor` ("Multicolor 8") had no matching block, so the first hiRes was used.
- **Image check:** all 7 image URLs returned 200 on a HEAD request before the push.
- **Copy:** every ₹ figure and discount percentage in titles, descriptions and howTo was checked against price and M.R.P.
- **Affiliate links:** all use `https://www.amazon.in/dp/<ASIN>?tag=ashoksachdev-21`.

## Already in DB (re-verified on the PDP)

| ID | Product | Card | PDP | DB | Verdict |
|---|---|---|---|---|---|
| #8822 | Havells | ₹499 | ₹749 / M.R.P. ₹1,190, coupon badge | ₹749 / ₹1,190 | The card shows the post-coupon price. No change |
| #17913 | NIRLON | n/a | ₹2,419 / ₹4,920 | ₹2,419 / ₹4,920 | Matches. No change |

## Rejects

| ASIN | Product | Reason |
|---|---|---|
| B0FN8BPVTD | Sedell | Card ₹148, PDP ₹599 (drift). Logged to `dd-rejected.json` |
| B0BJ663D77 | Karcher AF20 | Card ₹8,370, PDP ₹9,299 (drift). Logged to `dd-rejected.json` |
| B0GFLSRY1N | "delete" card | The PDP is a STRIDERS Paw Patrol scooter with no price and no add-to-cart. Skipped |

## Dedup

Before the push, all 7 ASINs were checked against the prod DB by `productId`, slug substring and affiliateUrl substring, which also catches legacy null-productId rows. All 7 returned 0 hits.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` with the 7 slugs returned **HTTP 200, 10 urls** |
| Prod page | `/gap-mens-t-shirt-olive-b0ffhhsc4h` returned 200 |
| Sitemap | ISR (30 min). The new rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, so it carries the deals immediately |

## CEO audit (about 10:31 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.19s, `/offers` 0.08s, `/blog` 0.73s, `/sitemap.xml` 0.08s, `/feed.xml` 0.09s, `/api/deals` 0.10s, all 200 | OK. `/blog` latency is back under 1s, so the 11-30k watch is cleared |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,350 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17973 (0 min old, this tick) | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers about 40% of Amazon cards | Carried |
| DesiDime homepage 0 cards (11-30e) | 34 cards this tick | Recovered, closed |
