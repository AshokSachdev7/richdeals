# DESIDIME-INGEST tick: 2026-12-02d (about 06:30 IST)

**Result:** **1 new deal pushed LIVE** (#18251, Amazon). Bulk push returned 201 with count 1. IndexNow: HTTP 200 (4 URLs).

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count |
|---|---|
| Cards discovered | 33 |
| Dropped (junk / other-store / unresolved) | 9 |
| Resolved to a single product | 23 |
| Already in DB (productId) | 14 |
| Rejected in the last 24 h (skip list) | 8 |
| Fresh | 1 |

Dropped before the product stage includes "Senco 10g Silver @ 1509 using SBI Visa D" (visit link did not resolve).

## Pushed

| # | Deal | ID | Price | MRP (off) |
|---|---|---|---|---|
| 1 | [UGREEN 240W USB-C to USB-C Cable, 1 m (Nylon Braided)](https://richdeals.in/ugreen-240w-usb-c-to-usb-c-cable-1m-b0bhy76y1k) | #18251 | ₹1,052 | ₹2,878 (63%) |

How it was verified:
- Amazon PDP `B0BHY76Y1K` read in the logged-in Playwright tab (same-origin fetch): `.a-price-whole` ₹1,052, basis price ₹2,878, `#availability` "In stock", add-to-cart present, no captcha.
- Image from `colorImages` hiRes (`71-PUoMtvpL`), HEAD 200.
- Description built from PDP bullets only: 240W PD with E-Marker (48V 5A), USB 2.0 480 Mbps, 1 m nylon braided, **no video output**.
- Affiliate link: `tag=ashoksachdev-21`. DesiDime `tag=desidime01-21` stripped.
- Dedup before push: 0 rows by productId and 0 legacy rows (null-productId) by affiliateUrl/title. After push: exactly 1 row for the ASIN.
- Read back from the DB: #18251 LIVE, ₹1,052 / ₹2,878 / 63%. Prod page 200 in 0.19 s.

## Repost re-verified (dups whose card price differs from the DB)

| Deal | ID | Card | Product page now | DB | Action |
|---|---|---|---|---|---|
| CELLO toaster (B07YQ5SN4H) | #18228 | ₹196 | ₹327 / ₹545, in stock, add-to-cart present | ₹327 | None (card price is post-coupon) |
| CELLO Discovery Pro juicer mixer grinder (B0FG34VR4L) | #10599 | ₹2,999 | ₹4,999 / ₹8,995 | ₹4,999 / ₹8,995 | None, DB matches |
| Amazon Basics 2-slice sandwich maker (B0GVKJTS9L) | #8966 | ₹768 | ₹791 / ₹3,545 | ₹791 / ₹3,545 | None, DB matches |

The other 11 dups have the same card price as the DB: SOS gainer #18250 ₹450, Belkin earphones #18247 ₹2,199, Nike backpack #18248 ₹1,397, Razer mouse #18249 ₹9,999, RR Zello geyser #11191 ₹5,749, Casio watch #18226 ₹1,796, Safari Thrive bag #13228 ₹589, Solimo containers #18229 ₹258, Stony Brook suitcase #18227 ₹1,099, YogaBar #18210 ₹799, Adofys case #18188 ₹845.

## Rejected / skipped (24 h skip list, from earlier ticks)

Belkin power bank B0928LVPNW, Gwalia bhujia (Flipkart Minutes), Hamaramall hair dryer, JioMart Tata Sampann hing, Motorola g37 power, ViewSonic 27" QHD, Mivi Fort H880, X "Year-End Card Check".

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (1 slug + 3 hub URLs): **HTTP 200** |
| Sitemap | ISR, at most 30 min stale. #18251 is not in the top-100 pin set, so it stays out of the deals sitemap and is `noindex,follow` by design |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit (about 06:30 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.11s, `/blog` 0.60s, `/sitemap.xml` 0.05s, `/feed.xml` 0.09s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,628 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18251 (this tick) | OK |
| Posts | 520, 0 coverless, 0 SEO-less. 12-01 IST = 2. 12-02 IST = 1 at 06:30 IST; CONTENT-SEO fires at about 06:39 IST | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- 82 top-100 pins reach 7 days of `priceValidUntil` on 12-06. Reprice them with PriceHistory rows before then.
- The IFS redirector is dead (12-01k through 12-02c). The thumb-id fallback finds Amazon only, so Flipkart cards are lost.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- Tooling: the `reticle` MCP server failed to connect this session. It is not used by any cron.
