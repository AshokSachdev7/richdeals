# DESIDIME-INGEST tick: 2026-12-01l (about 22:10 IST)

**Result:** **5 new deals LIVE** (#18206–#18210: 4 Amazon, 1 Flipkart) and **1 reprice** (#3666). The bulk push returned `201 count 5`, all created. IndexNow returned **HTTP 200 for 9 urls** (5 new + 1 repriced slug, plus 3 hubs). Prod spot-check: the Razer Basilisk page returns 200.

## Stage 1

| Step | Result |
|---|---|
| Cards (`/new` + homepage) | 34 |
| JUNK / GROCERY / store filter | 9 dropped |
| Non-product | 1 (Campus shoes: icubeswire tracking link) |
| Resolved via `visit.desidime.com` | 24 |
| Already in DB | 3 (#3666, #18188, #8966) |
| Rejected in the last 24 h | 7 |
| Fresh | 14 |

## Pushed (5)

| # | Deal | ID | Price | MRP (off) |
|---|---|---|---|---|
| 18206 | Razer Basilisk V3 wired gaming mouse (Smartchoice) | `B097F8H1MC` | ₹3,749 | ₹7,499 (50%) |
| 18207 | Philips 20000mAh 22.5W power bank, Slate Black | `B0FJLTYXND` | ₹1,599 | ₹3,999 (60%) |
| 18208 | Borosil 250 ml drinking glass set of 2, coloured bottom | `B0H1CMQDCF` | ₹326 | ₹765 (57%) |
| 18209 | Ankoda wired stereo earphones with mic | `B0H9HTSXJJ` | ₹65 | ₹799 (92%) |
| 18210 | Yogabar Plant Protein powder 1 kg (Plain/Chocolate) | Flipkart `PSLHEBMHRACZVBCZ` | ₹799 | ₹3,200 (75%) |

- **Verify:** Amazon in the logged-in Playwright tab (`.a-price-whole` in `#corePriceDisplay`, `.basisPrice` MRP, `#availability`, add to cart present). Borosil card ₹327 vs PDP ₹326, within ±₹1; pushed at PDP ₹326. Yogabar via Flipkart ld+json `Product.offers` (₹799, InStock) in a Playwright tab; MRP and pack size from page text. Flipkart's "Buy at ₹759" is an offer-dependent figure; the copy mentions checkout offers without a ₹ value.
- **Affiliate:** Amazon `/dp/<ASIN>?tag=ashoksachdev-21`; Flipkart `/p/itm29e7555c612ec?pid=PSLHEBMHRACZVBCZ&affid=djhackraj`.
- **Dedup:** checked right before the push against `productId`, `affiliateUrl` containing the ID, and slug containing the lowercase ID (covers legacy null-pid rows): 0 hits for all 5.
- **Image:** Amazon `#landingImage` `data-old-hires`; Flipkart `rukmini1.flixcart.com`. Dry run HEAD 200 for all 5.
- **₹ guard:** passed (script-enforced). Ids read back from the DB (the bulk response returns null ids).
- **Ankoda:** listed as iPhone 7–14 compatible; the copy tells buyers to check the connector matches their phone.

## Repriced (1)

| # | Deal | Was | Now |
|---|---|---|---|
| 3666 | Mivi Fort S80 80W soundbar (Flipkart `ACCGRHA8E3JXMDZN`) | ₹3,499 / ₹7,999 (56%) | ₹2,249 / ₹7,999 (72% off) |

- Flipkart ld+json read in the Playwright tab, InStock. Title and description updated; `PriceHistory` row written. Slug and affiliate URL unchanged.

## Repost re-verified (no change)

| # | Deal | PDP / DB |
|---|---|---|
| 18188 | Adofys GoPro dive housing (`B0941833RB`) | ₹845 / ₹2,899, already correct (only 1 left) |
| 8966 | Amazon Basics sandwich maker (`B0GVKJTS9L`) | ₹791 / ₹3,545, already correct; the card's ₹768 is stale |

## Rejected

| Candidate | Reason |
|---|---|
| Havells Monza Pro 25 L (`B0FBLWTJ85`) | Price drift: card ₹6,482, PDP ₹7,980 (coupon badge) — logged to `dd-rejected.json` |
| Kitchen cleaner (`B0FNKP2ZX2`) | No buy box: no price, no add to cart — logged to `dd-rejected.json` |
| Nature Purify Anjeer | Grocery |
| Hawkins frying pan | Drift (user-specific price) |
| Motorola G77 Power | Drift |
| Herbal Red Onion shampoo (Digihaat) | No ld+json |
| TIMEX watch | Out of stock |
| Tata Sampann Hing (JioMart) | No ld+json |
| Senco silver (Instamart) | Bank-offer price |
| Campus shoes | icubeswire tracking link, not a product |

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (6 slugs): **HTTP 200, 9 urls** |
| Sitemap | ISR, at most 30 min stale. These deals are outside the top-100 index set, so noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,587 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18210 (this tick); cursor 18205. External cron picks up #18206–#18210 next runs | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- IFS redirector dead in ingest 12-01k (1 of 1 probe). The thumb-id fallback covers Amazon only; Flipkart cards are lost while it is down.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry. Watch.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
