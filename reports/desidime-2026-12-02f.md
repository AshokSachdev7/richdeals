# DESIDIME-INGEST tick: 2026-12-02f (about 11:00 IST)

**Result:** **2 new deals pushed LIVE** (#18260 SR rattan shoe rack ₹899, #18261 melting wall clock ₹899). Both prices were checked on the Amazon page in the logged-in Playwright tab, with an exact match to the card price and add-to-cart present. Bulk push returned 201 with count 2 (2 created). 6 rejected (4 Flipkart price drift, 2 Amazon out of stock). IndexNow: **HTTP 200** (5 URLs).

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count |
|---|---|
| Cards discovered | 36 |
| Dropped (junk / other-store / unresolved) | 15 |
| Resolved to a single product | 20 |
| Already in DB (productId) | 6 |
| Rejected in the last 24 h (skip list) | 6 |
| Fresh | 8 |

The first stage 1 run crashed when the DB tunnel dropped (about 10:3x IST). The tunnel reconnected on its own and the rerun completed.

## Pushed

| # | Deal | ID | Price | MRP (off) |
|---|---|---|---|---|
| 1 | [SR Premium Rattan-Pattern 6-Layer Shoe Rack (Green)](https://richdeals.in/sr-premium-rattan-6-layer-shoe-rack-green-b0hbqspd3p) | #18260 | ₹899 | ₹1,799 (50%) |
| 2 | [Vintage Retro Melting Wall Clock (Dali-Inspired Shelf Decor)](https://richdeals.in/vintage-retro-melting-wall-clock-dali-shelf-decor-b0d1v2zycc) | #18261 | ₹899 | ₹1,999 (55%) |

How they were verified:
- **#18260 Amazon B0HBQSPD3P:** PDP read in the logged-in Playwright tab (same-origin fetch, no captcha). `.a-price-whole` ₹899, basis price ₹1,799, `#availability` "In stock", add-to-cart present. Image from `colorImages` hiRes keyed by `landingAsinColor` "Green 6 Layer" (`71N+1Ywf1vL`), HEAD 200. Description uses only the PDP bullets.
- **#18261 Amazon B0D1V2ZYCC:** `.a-price-whole` ₹899, basis price ₹1,999, "In stock", add-to-cart present. Image `71P4mEdJSHL`, HEAD 200. The Amazon title says both "Gold" and "(Silver)", so our title leaves the colour out. The description uses only the PDP bullets (Dali inspiration, Arabic-numeral dial, silent movement, about 17.8 x 11.4 cm).
- Affiliate `tag=ashoksachdev-21` on `/dp/ASIN`.
- ₹ guard: every ₹ amount in the title, description and how-to equals the price or MRP.
- Dedup before push: 0 DB rows by productId, by `affiliateUrl` containing the ASIN, or by slug containing the ASIN (catches legacy null-pid rows). Not in `tg-multi-seen.json`. Read back after push: exactly 1 row per product, LIVE, price and MRP as above. Both prod pages return 200 (0.15 s each).

## Rejected

| Deal | ID | Card | Product page now | Reason |
|---|---|---|---|---|
| Glen chimney (Flipkart) | CHYHCHZHDFFHAMZN | ₹6,864 | ₹7,299 | Drift ₹435 |
| HP KM190 keyboard (Flipkart) | ACCHZPJZJN4BRAVC | ₹521 | ₹1,255 | Drift ₹734 |
| Acer KA222Q monitor (Flipkart) | MONHP2VGG4KUCGHQ | ₹4,724 | ₹5,599 | Drift ₹875 |
| Dabur Glucose-D (Flipkart Minutes) | ESRF3T7T8GZQZGGG | ₹115 | ₹174 | Drift ₹59; also a grocery item |
| Luminous 1202 mini UPS (Amazon) | B08XC1NP9D | ₹388 | No price, "Currently unavailable", no add-to-cart | Out of stock |
| Crompton SensoSmart 60 cm chimney (Amazon) | B0B65NQBQS | ₹8,631 | No price, "Currently unavailable", no add-to-cart | Out of stock |

The Flipkart card prices look like bank-offer prices; the live ld+json price is higher on all four. All six are in `dd-rejected.json` (24 h skip). Crompton was added this tick; the other five were already there from stage 1.

## Dups (already in the DB)

Jockey thermal set B0FTYXBXMS ₹729 (#18259, pushed by TG 12-02k minutes earlier at the same verified price), CELLO juicer B0FG34VR4L, Stony Brook suitcase, YogaBar, Adofys case, Amazon Basics sandwich maker. CELLO (₹2,999 card vs DB ₹4,999) and the sandwich maker (₹768 card vs DB ₹791) were re-verified on their PDPs in 12-02e; the DB matched the PDP then. Not re-read this tick.

## Skipped (24 h skip list, from earlier ticks)

JioMart Tata Sampann hing, Motorola g37, ViewSonic 27" QHD, Mivi H880, Senco silver (Instamart), X "Year-End Card Check".

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (2 slugs + 3 hub URLs): **HTTP 200 for 5 urls** |
| Sitemap | ISR, at most 30 min stale. #18260 and #18261 are not in the top-100 pin set, so they stay out of the deals sitemap and are `noindex,follow` by design |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit (about 11:00 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.10s, `/blog` 0.62s, `/sitemap.xml` 0.08s, `/feed.xml` 0.11s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,638 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18261 / 18259. The 2 deals were pushed seconds ago; the external broadcast cron picks them up next run | OK |
| Posts | 521, 0 coverless. 12-01 IST = 2. 12-02 IST = 2 | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- 82 top-100 pins reach 7 days of `priceValidUntil` on 12-06. Reprice them with PriceHistory rows before then.
- The IFS redirector is dead. The thumb-id fallback finds Amazon only, so Flipkart cards are lost.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`. The pid could be rebuilt into a `/p/itm` URL.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- The DB tunnel dropped once at about 10:3x IST and reconnected on its own.
- Tooling: the `reticle` MCP server failed to connect this session. It is not used by any cron.
