# DESIDIME-INGEST tick: 2026-12-02c (about 04:31 IST)

**Result:** **1 new deal pushed LIVE** (#18250, Flipkart). Bulk push returned 201 with count 1. IndexNow: HTTP 200 (4 URLs).

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count |
|---|---|
| Cards discovered | 34 |
| Resolved to a single product | 23 |
| Already in DB (productId) | 12 |
| Rejected in the last 24 h (skip list) | 10 |
| Fresh | 1 |

Dropped before the product stage:
- BookMyShow "Yeh Prem Mol Liya" BOGO offer (`/offers/` page, not a product).
- Safari Thrive school bag (Buy Now did not resolve to a product).

## Pushed

| # | Deal | ID | Price | MRP (off) |
|---|---|---|---|---|
| 1 | [SOS Nutrition Whey Protein Weight Gainer, 1 kg (Chocolate)](https://richdeals.in/sos-nutrition-whey-protein-weight-gainer-1kg-chocolate-pslggfhh3pxqxxgy) | #18250 | ₹450 | ₹1,500 (70%) |

How it was verified:
- Flipkart product page `pid=PSLGGFHH3PXQXXGY` was read in the Playwright tab. ld+json gave ₹450 and InStock. The selected variant on the page is Chocolate / 1 kg (₹450/1kg). Visible MRP is ₹1,500.
- The card said MRP ₹600. The product page says ₹1,500, so ₹1,500 was used.
- Flipkart marks the item non-returnable. The description says so.
- Affiliate link: `affid=djhackraj`. The DesiDime `affid=salescueli` / `affExtParam*` tags were stripped.
- Dedup before the push: 0 rows by productId, affiliateUrl, slug, or "SOS Nutrition" in the title, so null-productId legacy rows were covered too.
- Read back from the DB: #18250 is LIVE, ₹450 / ₹1,500 / 70%, Flipkart CDN image (HEAD 200). Prod page returns 200.

## Repost re-verified (dups whose card price differs from the DB)

| Deal | ID | Card | Product page now | DB | Action |
|---|---|---|---|---|---|
| CELLO Discovery Pro juicer mixer grinder (B0FG34VR4L) | #10599 | ₹2,999 | ₹4,999 / ₹8,995, in stock, add-to-cart present | ₹4,999 / ₹8,995 | None, DB matches |
| Amazon Basics 2-slice sandwich maker (B0GVKJTS9L) | #8966 | ₹768 | ₹791 / ₹3,545, in stock, add-to-cart present | ₹791 / ₹3,545 | None, DB matches |
| CELLO toaster (B07YQ5SN4H) | #18228 | ₹196 | ₹327, read in 12-02b | ₹327 | None (card price is post-coupon) |

The other 9 dups have the same card price as the DB: RR Zello PRO geyser ₹5,749, Casio watch ₹1,796, Solimo containers ₹258, Stony Brook suitcase ₹1,099, YogaBar ₹799, Adofys case ₹845, plus Belkin earphones, Nike backpack and Razer mouse, all pushed in 12-02b.

## Rejected / skipped (24 h skip list, from earlier ticks)

Belkin power bank B0928LVPNW, Gwalia bhujia, Hamaramall hair dryer, JioMart Realme Buds, JioMart Tata hing, Motorola g37, ViewSonic 27", Mivi H880, Senco silver (Instamart), X card post.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (1 slug + 3 hub URLs): **HTTP 200** |
| Sitemap | ISR, at most 30 min stale. #18250 is not in the top-100 pin set, so it stays out of the deals sitemap and is `noindex,follow` by design |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | 6/6 return 200 in sitemon 12-02e (04:06 IST). New page #18250 returns 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,627 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18250 (this tick) | OK |
| Posts | 520, 0 coverless, 0 SEO-less. 12-01 IST = 2. 12-02 IST = 1 at 04:31 IST; CONTENT-SEO fires next at about 06:39 IST | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector was dead in 12-01k, 12-01l, 12-02a and 12-02b. The thumb-id fallback finds Amazon products only, so Flipkart cards are lost.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- Tooling: the `reticle` MCP server failed to connect this session. It is not used by any cron.
