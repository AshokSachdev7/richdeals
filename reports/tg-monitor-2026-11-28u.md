# TELEGRAM-DEAL-MONITOR tick: 2026-11-28u (about 20:55 IST)

**Result:** **10 new deals went LIVE** (#17790–#17799: 8 Amazon, 2 Flipkart). **2 stale LIVE duplicates were repriced** (#3912 Pigeon cooker combo, #15691 Philips MMS2625B), each with a PriceHistory row and a new image. 1 duplicate matches the DB. 4 candidates were rejected after a PDP read, and 6 posts were skipped without one. IndexNow returned **HTTP 200** for 15 URLs (12 slugs plus 3 hub URLs).

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (tab 0). Groups with new posts since 11-28t were opened with a trusted sidebar click and read with an evaluate over the message list. The `t.me/s` fallback was not needed.
- **Shortlinks:** `amzn.to`, `amazn.lt`, `link.amazon` and `fkrt.co` links were resolved before dedup. `rogerkart.com/r/M9zEGsQ` did not resolve and was skipped.
- **Flipkart `fkrt.co`:** both links resolved to an unrelated itm path (a Dell G15 slug) carrying the correct `pid`. The PDP still renders the pid's product, so the price and stock were read on that page and the slug was written from the real product name.

## Pushed

| id | Deal | Store | Price | MRP | Off |
|---|---|---|---|---|---|
| 17790 | Denzour Nutrition Denz-Lean whey protein 1 kg (pista kulfi) | Amazon | ₹1,989 | ₹2,989 | 33% |
| 17791 | Nova NHP-8104 1400 W compact hair dryer | Amazon | ₹575 | ₹1,195 | 52% |
| 17792 | Philips MMS8085B convertible 2.1 soundbar 80 W | Amazon | ₹7,299 | ₹10,990 | 34% |
| 17793 | Boys half-sleeve hooded T-shirt (size variants) | Amazon | ₹99 | ₹499 | 80% |
| 17794 | Magic eraser cleaning sponge (pack of 4) | Amazon | ₹119 | ₹599 | 80% |
| 17795 | Artificial faux eucalyptus plants with pot (pack of 8) | Amazon | ₹216 | ₹799 | 73% |
| 17796 | BOROPLUS FromMaa gentle baby shampoo 200 ml | Amazon | ₹85 | ₹213 | 60% |
| 17797 | Plum Candy Melts vegan lip balm (Red Velvet Love) | Amazon | ₹159 | ₹295 | 46% |
| 17798 | Garnier Men Acno Fight anti-pimple face wash 300 g | Flipkart | ₹343 | ₹818 | 58% |
| 17799 | CLASSIC TORCH men's cargos (size variants) | Flipkart | ₹799 | ₹1,799 | 56% |

- **Amazon check:** in the logged-in Playwright tab. `#corePriceDisplay .a-price-whole`, M.R.P. from the `#centerCol` text, stock from `#availability` plus `#add-to-cart-button`.
- **Flipkart check:** curl gets a 403, so the PDP was read in a Playwright tab: ld+json `Product.offers.price` and availability. M.R.P. was taken from the price block text, because a body-text M.R.P. regex returned values below the selling price.
- **Affiliate:** Amazon `?tag=ashoksachdev-21`; Flipkart `/p/itm…?pid=…&affid=djhackraj`.
- **Push:** `201 count 10`, all 10 rows created LIVE. ₹ guard passed. Ids confirmed from the DB by slug.
- **Prod spot-check:** #17799 returns 200.

## LIVE duplicates repriced

| id | Item | Old | New | MRP | Off |
|---|---|---|---|---|---|
| 3912 | Pigeon by Stovekraft 12708 aluminium pressure cooker combo | ₹1,079 | ₹948 | ₹1,995 | 52% |
| 15691 | Philips MMS2625B 2.1-channel Bluetooth multimedia speaker | ₹3,299 | ₹3,499 | ₹4,990 | 30% |

- **How:** `prisma.deal.update` (price, mrp, discountPct, title, description, howTo, image) plus a `PriceHistory` row. ₹ and % guards passed. Slugs unchanged.
- **Prod:** #3912 returns 200.
- **No change:** B0D6B9HZ6N Dabur Gulabari soap at ₹121 matches the DB.

## Rejects and skips

| Item | Reason |
|---|---|
| B0H6BNSVRK Himalaya diapers | No price, no add-to-cart |
| B0H8TJ4WMX fridge cover | No M.R.P. |
| B08RCH8RVX Aric prayer flags | Minimum quantity 2, small image only |
| NIVEA Cocoa lotion (Flipkart MSCEYAVKGFEPR3QD) | Drift: post ₹282, PDP ₹430 |
| Parachute | `/s?` search link |
| Rogerkart `rogerkart.com/r/M9zEGsQ` | Did not resolve |
| Yoga Bar, Philips | Category posts |
| Palmonas, Ajio | Category posts |
| Swiggy | Coupon post |

## Freshness

- **IndexNow:** `indexnow-ping.mjs` for the 10 new slugs and the 2 repriced slugs → **HTTP 200**, 15 URLs.
- **Sitemap:** the deals child is the top-100 pinned set, so new deals are `noindex` by design.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** 15 ids added (2 were already present), 5,934 entries.

## CEO audit (about 20:56 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.23s, `/offers` 0.08s, `/blog` 0.56s, `/sitemap.xml` 0.06s, `/feed.xml` 0.09s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,193 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17799 / 17789 | Expected lag: the external tg-broadcast run picks up the 10 new rows |
| Posts on 11-28 (IST) | 2 (#643, #644) / coverless 0 | OK |
| Unpushed commits | 0 before this report | OK |
| Still open | 11-26 IST had 0 posts (outage gap, history). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
