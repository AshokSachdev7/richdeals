# DESIDIME-INGEST tick: 2026-11-29l (about 22:45 IST)

**Result:** **4 new deals pushed LIVE** (#17930 to #17933: 3 Amazon, 1 MDComputers via Cuelinks). **3 LIVE duplicates repriced** (#649 Haier fridge, #8822 Havells iron, #11377 SmartBuy purifier). 5 fresh candidates were rejected for price drift. IndexNow returned **HTTP 200 for 10 URLs**.

## Stage 1

`node --env-file=.env scripts/ingest-desidime.mjs` (cards only, no per-deal pages).

| Step | Count | Note |
|---|---|---|
| Cards discovered | 34 | `/new` + homepage |
| Product-resolved | 22 | After the JUNK / GROCERY filters and resolve drops |
| Already in DB | 12 | Re-verified below |
| In 24h reject window | 1 | Instamart Lava Bold N2 |
| Fresh | 9 | |
| Dropped at resolve | 1 | Electral, which resolved to `amazon.in/medical/browse` (a category page) |

Legacy dedup (by `productId` case-insensitive, slug suffix and `affiliateUrl` contains) found no null-pid rows for any fresh pid.

## Pushed

`POST /admin/deals/bulk` returned 201 with `count: 4`, all `created: true`.

- **Amazon prices:** read in the logged-in Playwright tab (`#corePriceDisplay .a-price-whole`, `.basisPrice`, `#availability` + `#add-to-cart-button`, no captcha).
- **MDComputers price:** from `productLd` (ld+json, InStock).
- **Copy:** all original, dated "checked on 29 November 2026", and passed the ₹ guard.

| id | pid | Store | Item | Price | MRP | Off |
|---|---|---|---|---|---|---|
| 17930 | B079H8YJTH | Amazon | Fastrack analog-digital men's watch NM38035SP01 | ₹2,064 | ₹3,895 | 47% |
| 17931 | B0DHLBLFXQ | Amazon | JBL Wave Buds 2 ANC earbuds | ₹2,799 | ₹6,999 | 60% |
| 17932 | B0B285S37T | Amazon | GADGETS WRAP PS5 controller skin | ₹91 | ₹499 | 82% |
| 17933 | 369adcf3810a | MDComputers (Cuelinks) | Nextron Nforce RX 580 8GB graphics card | ₹13,889 | ₹29,999 | 54% |

- **Stock:** the Fastrack PDP showed "Only 4 left" and the skin PDP showed "Only 1 left".
- **Images:**
  - The 3 Amazon images (`m.media-amazon.com`) returned HEAD 200.
  - The MDComputers image returns **403 to a bare client** and 200 to a browser UA. It still renders because `ProductImage` uses `unoptimized`, so the visitor's browser fetches it directly from the store. Googlebot may get a 403 for the OG/JSON-LD image on this one page.
- **Prod:** all 4 slugs return 200.

## LIVE duplicates checked

| Row | Item | DB | PDP | Action |
|---|---|---|---|---|
| #649 | Haier 325L fridge | ₹39,990 | ₹37,990 / ₹61,790 | **Repriced**, now 39% off |
| #8822 | Havells Glydo dry iron | ₹714 | ₹749 / ₹1,190 | **Repriced**, now 37% off |
| #11377 | SmartBuy PureAura purifier (Flipkart) | ₹4,799 | ₹6,320 / ₹20,000 | **Repriced**, now 68% off |
| #16561 | Eureka Forbes AeroGuard AP 175 | ₹3,599 | ₹3,599 | Unchanged |
| #17687 | Olay | ₹624 | ₹624 | Unchanged |
| #17900 | Redmi strap | ₹99 | ₹99 | Unchanged |
| #6286 | Nu Republic | ₹699 | ₹699 | Unchanged |
| #5249 | boAt kids headphones | ₹1,299 | ₹1,299 | Unchanged |
| #12977 | Philips TAT1269 | ₹899 | ₹899 | Unchanged |
| #5778 | boAt Airdopes 222 | ₹899 | ₹899 | Unchanged |
| #17911, #17913 | Dollar brief, NIRLON cooker | | | Unchanged (verified in 11-29k) |

The 3 reprices were made with `prisma.update` (price, discountPct, title and description) plus a PriceHistory row each.

## Rejects and skips

All 5 were logged to `dd-rejected`, keyed by productId.

| pid | Item | Reason |
|---|---|---|
| B0DZHNQJQW | TCL 32" TV | Drift: card ₹14,990, PDP ₹18,990 |
| B0GVK5Q87C | TCL 43" TV | Drift: card ₹30,865, PDP ₹34,990 |
| B0HQ666MJT | Wall shelves | Drift: card ₹291, PDP ₹298 |
| B0FC2NZ8PC | RR fan | Drift: card ₹1,407, PDP ₹1,457 (second tick in a row) |
| SMWHDA8AHFGEWKZY | Samsung Galaxy Watch8 Classic (Flipkart) | Drift: card ₹20,749, PDP ₹30,999 |

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with 7 slugs (4 new + 3 repriced). Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 10 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 22:45 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.16s, `/offers` 0.11s, `/blog` 0.59s, `/sitemap.xml` 0.06s, `/feed.xml` 0.08s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,314 / 0 / 0 / 0 | OK, up 4 |
| Newest deal / broadcast cursor | #17933 / 17929 | The cursor is 4 behind because these deals were just pushed. The external broadcast cron catches up on its next run |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 / SEO-less 0 | OK, rule met |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector has recovered but flaps (6/104) | Carried |
