# DESIDIME-INGEST tick: 2026-12-03b (about 04:36 IST)

**Result:** **3 new deals pushed LIVE** (#18284 to #18286): 1 Amazon, 2 Myntra. Bulk push returned 201 with count 3 (3 created). 4 rejected after verification. IndexNow: **HTTP 200** (6 URLs).

## Stage 1

| Step | Count |
|---|---|
| Cards (`/new` + homepage) | 32 |
| Dropped by JUNK / GROCERY / non-product filters | 16 |
| Resolved to a merchant URL | 14 |
| Already in DB (dups) | 3 |
| Rejected within the last 24h (skipped) | 6 |
| Fresh candidates verified | 5 |
| Accepted | 3 |

## Pushed

| # | Deal | ID | Store | Price | MRP (off) |
|---|---|---|---|---|---|
| 1 | [Dollar Mens Cotton Rich Boxer (Pack of 3)](https://richdeals.in/dollar-mens-cotton-rich-boxer-pack-of-3-b0dxkrjll9) B0DXKRJLL9 | #18284 | Amazon | ₹285 | ₹1,299 (78%) |
| 2 | [Snitch Men Omen Eau De Parfum 100 ml](https://richdeals.in/snitch-men-omen-eau-de-parfum-100ml-34409825) 34409825 | #18285 | Myntra | ₹249 | ₹1,099 (77%) |
| 3 | [Snitch Men Notes That Linger EDP 100 ml](https://richdeals.in/snitch-men-notes-that-linger-edp-100ml-42954256) 42954256 | #18286 | Myntra | ₹300 | ₹1,499 (80%) |

How they were verified:
- Amazon B0DXKRJLL9 was read in the logged-in Playwright tab: `.a-price-whole` in `#corePriceDisplay` = ₹285 (card price), MRP from `#centerCol`, add-to-cart present. Affiliate `tag=ashoksachdev-21` on `/dp/ASIN`; image is an `m.media-amazon.com` hiRes file.
- Both Myntra deals were checked with `productLd()`: ld+json `offers.price` equal to the card price (±₹1), availability InStock. Affiliate is InRDeals (`inr.deals/track?id=inr678975705…`), per the Myntra rule. Images are `assets.myntassets.com`.
- ₹ guard: every ₹ amount in the title, description and how-to equals the price or MRP. The Amazon draft had an "under ₹100 a piece" line; it was rewritten without a figure before the push, so the guard has no exemptions.
- Dedup before push: 0 DB rows by productId, by `affiliateUrl` containing the id, or by slug containing the id (catches legacy null-pid rows). Read back after push: exactly 1 LIVE row per product at the prices above. All 3 prod pages return 200.

## Rejected

| Deal | ID | Reason |
|---|---|---|
| Magicpin | e39b5af33835 | A game, not a product; no ld+json |
| Instamart Skore | 2e14c8776aba | Out of stock; page ₹759 vs card ₹284 |
| Navi UPI | n/a | Resolves to the Play Store |
| Heathered Zip-Front Jacket | n/a | Cloudflare 403 at visit.desidime, merchant URL not resolvable |

## Dups (already in DB)

- KENT B09P3ZFTXG (#12869): page ₹1,099 / MRP ₹2,999, same as the DB row, so no update needed.
- Livzing B0DT9MTD29 and AGARO B09V5KKSTN: pushed in 12-03a.

## Skipped (rejected within 24h)

MSI 27" WQHD, Ajio windcheater, Cult walking pad, PROTOUCH B0BQF5Y81T, X card, Senco silver.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (3 slugs + 3 hub URLs): **HTTP 200 for 6 urls** |
| Sitemap | ISR, at most 30 min stale. The new deals are not in the top-100 pin set, so they stay out of the deals sitemap and are `noindex,follow` by design |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit (about 04:36 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.14s, `/offers` 0.08s, `/blog` 0.62s, `/sitemap.xml` 0.09s, `/feed.xml` 0.08s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,663 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18286 / 18283. The 3 deals were pushed minutes ago; the external broadcast cron picks them up next run | OK |
| Posts | 521, 0 coverless, 0 seo-less. 12-01 IST = 2, 12-02 IST = 2, 12-03 IST = 0 so far (the CONTENT-SEO slot is about 06:39 IST) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- 82 top-100 pins reach 7 days of `priceValidUntil` on 12-06. Reprice them with PriceHistory rows before then.
- IFS redirector flapping. The thumb-id fallback finds Amazon only.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`. The pid could be rebuilt into a `/p/itm` URL.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- Tooling: the `reticle`, hubspot and zoom MCP servers failed to connect. None is used by any cron.
