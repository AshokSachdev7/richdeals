# SEO-AUDIT-FIX daily tick: 2026-11-30 (about 06:11 IST)

**Result:** The on-page audit found 0 template defects. One real defect was in the index set: 12 of the 100 top-100 pins could not serve a usable page. Ten were unavailable or 404 on Amazon, #2012 had a broken Flipkart URL and #3506 was out of stock. All 12 were swapped for 12 LIVE pages from the GSC 90-day pull, each repriced on its PDP today with a fresh PriceHistory row. Commit `d509a6e` was deployed and ended "api 200 / web 308". Prod `/api/deals/top-indexable` returns 100 slugs: all 12 new ones are in and all 12 old ones are out. IndexNow returned HTTP 200 for 31 URLs.

## Page audit (prod, about 06:05 IST)

| Surface | Checked | Result |
|---|---|---|
| Home, `/offers`, `/blog`, `/freebies`, `/coupons`, store and category hubs | title, meta description, canonical, robots, H1, JSON-LD | OK |
| Sitemap index | pages 72, deals 100 (top-100 by design), blog 498 | OK |
| `robots.txt` | AI crawlers allowed, sitemap listed | OK |
| `/llms.txt`, `/llms-full.txt` | 17,480 B and 39,754 B, both 200 | OK |
| `/feed.xml` | 41,777 B, 200 | OK |
| Deal pages (top-100) | canonical, robots, Product/Offer, `priceValidUntil` | 89 OK. **11 had no `priceValidUntil`**: 10 click-backfill fills plus #2012 (see Defect) |
| Deal pages (outside top-100) | `noindex, follow`, out of sitemap | OK, by design |
| Blog posts (newest 3) | Article, cover, alt, canonical | OK |

## Defect: dead pins in the top-100 index set

`topIndexable()` serves LIVE pins first and fills the gaps from `clickCount`. Ten pins had gone dead (unavailable or 404 on Amazon), so 10 click fills with no Offer date took their place. #2012 had a broken Flipkart affiliate URL (`/indiafreestuff/p/` pid). #3506 was out of stock.

**Fix:** `apps/api/src/deals/gsc-proven.ts` now swaps 12 slugs in place (100 pins, 100 unique). The header reads "90d 2026-08-31 to 2026-11-28; re-pinned 2026-11-30".

| Out | Reason | In | PDP price (DB was) | MRP | Copy fix |
|---|---|---|---|---|---|
| #3692 Samsung 189L fridge | unavailable | #4065 Solimo curtain | 480 (284) | 1,399 | none needed |
| #4020 Cockatoo treadmill | unavailable | #2479 Tower air fryer | 2,999 (=) | 9,999 | none |
| #2995 Noise Force watch | unavailable | #3142 Ant Esports fan | 459 (=) | 999 | none |
| #2473 Havells groomer | unavailable | #2971 Whisper Bindazzz | 144 (150) | 399 | title "Rs.144 (64% Off)", description ₹ fixed |
| #762 Galaxy Buds Core | unavailable | #1489 iPhone 16 | 76,990 (76,999) | 89,900 | description ₹ fixed |
| #3925 Frontech monitor | unavailable | #3992 Lifelong induction | 1,699 (1,799) | 3,595 | none needed |
| #3534 Bombay Shaving trimmer | unavailable | #4031 Zebronics soundbar | 3,199 (=) | 5,599 | none |
| #3840 Ant gamepad | unavailable | #4030 Mivi Fort Sonic | 5,699 (4,299) | 25,999 | title and description ₹ fixed |
| #4161 Amazon Basics dongle | unavailable | #2510 Parachute shampoo | 196 (=) | 370 | none |
| #4067 Bajaj smart bulb | unavailable | #4207 Vebeto piano | 698 (=) | 1,999 | none |
| #2012 Man Company deo set | broken Flipkart URL | #4032 Portronics holder | 301 (219) | 899 | title and description ₹ fixed |
| #3506 Amazon Basics stand | out of stock, now EXPIRED | #3721 Wipro switch pack | 2,107 (998) | 4,800 (was null) | title ₹ fixed |

Candidates rejected: #3687 (only 1 left in stock); #4135, #11869 and #2439 (unavailable); #450 (404).

## Other DB fixes (PDP-verified, each with a PriceHistory row)

| Deal | Action |
|---|---|
| #2321 soap kit (GSC top four) | 289 confirmed. Fresh PriceHistory, so the Offer date moves from 12-07 to 12-14 |
| #3492 Aadhik gas saver (GSC top four) | 216 → 231; title "₹231 (77% Off)", description ₹ fixed |
| #12963 Himalaya pants | Unavailable on Amazon, set to **EXPIRED** (its date expired 12-01; the page stays live with the banner and Offer = Discontinued) |
| #3506 Amazon Basics stand | Unavailable, set to **EXPIRED** |
| #4188 Bluemix mixer + iron | Flipkart ld+json reports OutOfStock, set to **EXPIRED** |

`discountPct` was recomputed as round((mrp − price) / mrp × 100) on all 14 repriced rows. The 4 schema-audit flags (#12963 plus the GSC top four) are all closed.

## Top-100 index set after deploy

- `/api/deals/top-indexable` (prod API): 100 slugs, 12/12 new pins in, 12/12 old ones out.
- Deal page robots and sitemap: the web layer caches `/deals/top-indexable` for 1,800s (`apiGet … 1800` in `apps/web/src/lib/api.ts`), so at 06:11 IST the new pins still served `noindex, follow`. This is the known 30-minute lag. Prod has no REVALIDATE_SECRET, so it cannot be forced. **Re-checked at 06:13 IST:** Mivi and Tower now serve `index, follow`, so the page layer has healed. The deals sitemap child (100 `<loc>`) is still on its old ISR copy: it has no Mivi, Tower or Solimo entries and still carries the old Samsung pin. That cache window is separate and closes within 30 minutes.
- Spot check: `/mivi-fort-sonic-200-soundbar-…` serves Offer price 5699 = DB and `priceValidUntil` 2026-12-14.

## Freshness

- IndexNow: `indexnow-ping.mjs` with 28 slugs (12 in, 12 out, #2321, #3492, #12963, #4188) plus the 3 hub and sitemap URLs → **HTTP 200 for 31 URLs**.
- Sitemap: the deals child follows top-indexable on ISR 1,800s, so the swap appears within 30 minutes. No new static route, so `staticRoutes` is unchanged.
- `llms.txt`: `force-dynamic`, so it carries the new prices on every request. No new hub page.

## Root cause

The pins were frozen on 11-27 from a 90-day GSC pull. Amazon listings go unavailable or 404 within days. The pin list has no liveness check, so a dead pin silently hands its slot to a click fill with no Offer date. A monthly re-pin is too slow for that. Fix going forward: the SEO-AUDIT-FIX tick checks every pin's stock on the PDP and swaps any dead pin the same day.

## CEO audit (about 06:11 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.19s, `/offers` 0.10s, `/blog` 0.70s, `/sitemap.xml` 0.07s, `/feed.xml` 0.08s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,332 / 473 / 0 / 0 / 0 | OK. 3 fewer LIVE = the 3 expirations above |
| Newest deal | #17955 (195 min old) | OK. Overnight lull |
| Posts | 516 total, 0 coverless, 0 SEO-less, 1 on 11-30 (IST) | OK. The 06:39 CONTENT-SEO tick covers the second post |
| Unpushed commits | 0 after `d509a6e` | OK |

## Still open

| Item | Status |
|---|---|
| Deals sitemap child still on the pre-swap ISR copy at 06:13 IST (page robots already healed) | Self-heals within 30 minutes. The 06:47 SITEMON tick verifies Mivi, Tower and Solimo are in it |
| #2012 broken Flipkart URL | Un-pinned, so the page is now noindex. Low priority |
| Deploy script builds web before restarting rd-api | Open |
| Only about 6 of 13 Telegram groups active | Open |
| Prod has no REVALIDATE_SECRET | Credentials, so the owner decides |
| IFS redirector dead | Open |
