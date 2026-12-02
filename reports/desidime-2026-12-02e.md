# DESIDIME-INGEST tick: 2026-12-02e (about 08:31 IST)

**Result:** **2 new deals pushed LIVE** (#18252 Amazon, #18253 Myntra). Bulk push returned 201 with count 2. 1 rejected for price drift. IndexNow: **HTTP 200** (5 URLs).

## Stage 1 (`ingest-desidime.mjs`, cards only)

| Step | Count |
|---|---|
| Cards discovered | 35 |
| Dropped (junk / other-store / unresolved) | 13 |
| Resolved to a single product | 21 |
| Already in DB (productId) | 11 |
| Rejected in the last 24 h (skip list) | 7 |
| Fresh | 3 |

Dropped before the product stage includes the Jaspo Pursuit shuttlecock: its Flipkart URL is `/a/p/b?pid=STLHPY4YMWZCMBYF`, not a `/p/itm` path, so `affiliate()` returned null and the card went to `dd-dead`.

## Pushed

| # | Deal | ID | Price | MRP (off) |
|---|---|---|---|---|
| 1 | [Ant G30 Wired Gaming Mouse with RGB Backlight (7200 DPI)](https://richdeals.in/ant-g30-wired-gaming-mouse-rgb-7200-dpi-b0dv92lthn) | #18252 | ₹249 | ₹1,999 (88%) |
| 2 | [Van Heusen Women Cotton Hipster Brief (Beige, Ribbed)](https://richdeals.in/van-heusen-women-cotton-hipster-brief-beige-31603376) | #18253 | ₹89 | ₹299 (70%) |

How it was verified:
- **#18252 Amazon B0DV92LTHN:** PDP read in the logged-in Playwright tab (same-origin fetch). `.a-price-whole` ₹249, basis price ₹1,999, `#availability` "In stock", add-to-cart present, no captcha. Image from `colorImages` hiRes (`61eqTfww7TL`), HEAD 200. Description from PDP bullets only (5 DPI steps up to 7200, RGB, 7 buttons). Affiliate `tag=ashoksachdev-21`.
- **#18253 Myntra 31603376:** `productLd()` ld+json price ₹89 = card ₹89, verify `ok`. Description from the Myntra ld+json only (beige, solid, ribbed, cotton, hand wash). The card title "Panty Van Heusen @89" was rewritten. Affiliate via InRDeals (`inr678975705`), as required for Myntra. Image `assets.myntassets.com`, HEAD 200.
- ₹ guard: every ₹ amount in the title, description and how-to equals the price or MRP.
- Dedup before push: 0 rows by productId and 0 legacy null-productId rows. Read back after push: exactly 1 row per product, LIVE, price and MRP as above. Both prod pages return 200 (0.45 s and 0.42 s).

## Rejected

| Deal | ID | Card | Product page now | Action |
|---|---|---|---|---|
| Crompton Laser Ray Smile 24W LED batten, 4 ft, pack of 10 | B09NJ4H69L | ₹1,385 | ₹1,710, in stock | Rejected: drift of ₹325. Added to `dd-rejected.json` (24 h skip) |

## Repost re-verified (dups whose card price differs from the DB)

| Deal | ID | Card | Product page now | DB | Action |
|---|---|---|---|---|---|
| CELLO Discovery Pro juicer mixer grinder (B0FG34VR4L) | #10599 | ₹2,999 | ₹4,999 / ₹8,995, in stock | ₹4,999 / ₹8,995 | None, DB matches |
| Amazon Basics 2-slice sandwich maker (B0GVKJTS9L) | #8966 | ₹768 | ₹791 / ₹3,545, in stock | ₹791 / ₹3,545 | None, DB matches |

The other 9 dups have the same card price as the DB: Adofys case #18188 ₹845, Nike backpack #18248 ₹1,397, UGREEN cable #18251 ₹1,052, Razer mouse #18249 ₹9,999, Belkin earphones #18247 ₹2,199, PHILIPS TAH4050 #10173 ₹1,199, SOS gainer #18250 ₹450, YogaBar #18210 ₹799, Stony Brook suitcase #18227 ₹1,099.

## Skipped (24 h skip list, from earlier ticks)

Belkin power bank B0928LVPNW, JioMart Tata Sampann hing, Motorola g37 power, ViewSonic 27" QHD, Mivi Fort H880, Senco silver (Instamart), X "Year-End Card Check".

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (2 slugs + 3 hub URLs): **HTTP 200** |
| Sitemap | ISR, at most 30 min stale. #18252 and #18253 are not in the top-100 pin set, so they stay out of the deals sitemap and are `noindex,follow` by design |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit (about 08:31 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.38s, `/offers` 0.11s, `/blog` 1.95s, `/sitemap.xml` 0.09s, `/feed.xml` 0.12s, `/api/deals` 0.16s, all 200 | OK (`/blog` slow on this probe, was 0.59s at 08:06) |
| LIVE / PENDING_REVIEW | 17,630 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18253, this tick | OK |
| Posts | 521, 0 coverless, 0 SEO-less. 12-01 IST = 2; 12-02 IST = 2 | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- 82 top-100 pins reach 7 days of `priceValidUntil` on 12-06. Reprice them with PriceHistory rows before then.
- The IFS redirector is dead. The thumb-id fallback finds Amazon only, so Flipkart cards are lost.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()` (Jaspo shuttlecock this tick). The pid could be rebuilt into a `/p/itm` URL.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
