# TELEGRAM-DEAL-MONITOR tick: 2026-11-29a (about 00:49 IST)

**Result:** **4 new deals went LIVE** (#17843–#17846, all Amazon). **1 stale LIVE duplicate was repriced** (#7314 Parachute Advansed Cocoa Repair Body Lotion 600 ml, ₹192 → ₹195) with a PriceHistory row. 2 more duplicates were checked and left unchanged, and the category and loot posts were skipped. IndexNow returned **HTTP 200** for 8 URLs (5 slugs plus 3 hub URLs).

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (tab 0). Groups with posts since 11-28x were opened with a trusted sidebar click: Dealzone, Dealdost, SB Loots and CoolzTricks, each read back to about 23:45. The `t.me/s` fallback was not needed.
- **Stale groups (no new posts):** ONLINE SHOPPING DEALS (last 21:39), Rogerkart (20:15), Hidden Loot (10:23), IFS Tips (Thu), OMG (Wed), INDIAN CHEAP DEALS (Oct 29), NonStopDeals (Oct 5). Loot Deals 24x7 and Deal Dibba are inactive.
- **Shortlinks:** all `amzn.to` / `amazn.lt` / `link.amazon` links were resolved to `/dp/ASIN` before dedup.

## Pushed

| id | Deal | Store | Price | MRP | Off |
|---|---|---|---|---|---|
| 17843 | Beardo Godfather Beard Wash for Men, 100 ml | Amazon | ₹105 | ₹350 | 70% |
| 17844 | iBELL EO50LGDLX 50 L OTG, convection and motorised rotisserie, 2000 W | Amazon | ₹6,890 | ₹14,900 | 54% |
| 17845 | Boldfit crossbody gym duffel bag with shoe compartment, waterproof | Amazon | ₹499 | ₹1,199 | 58% |
| 17846 | Nike Gold Edition Eau de Toilette for Women, 100 ml | Amazon | ₹384 | ₹998 | 62% |

- **Where they were posted:** #17843 in Dealzone (11:57), SB Loots (11:50) and CoolzTricks (11:48). #17844 in Dealzone (12:02). #17845 in Dealdost (11:57) and SB Loots (12:01). #17846 in CoolzTricks (11:47).
- **Amazon check:** in-tab fetch in the logged-in Playwright tab (tab 1). Price from `#corePriceDisplay .a-price-whole`, M.R.P. from the `#centerCol` text, stock from `#availability` plus `#add-to-cart-button`, and image from `colorImages` `hiRes`. All 4 were in stock with add-to-cart and had no clip coupon.
- **Images:** 4/4 returned 200 on HEAD.
- **Dedup:** checked against the seen array plus the DB (productId, slug suffix, affiliateUrl). 0 hits for all 4.
- **Push:** `201 count 4`, all 4 rows were created LIVE. The ₹ guard passed.

## LIVE duplicates repriced

| id | Item | Old | New | MRP | Off |
|---|---|---|---|---|---|
| 7314 | Parachute Advansed Cocoa Repair Body Lotion 600 ml (B0CG16N3P4) | ₹192 | ₹195 | ₹575 | 66% |

- **How:** `prisma.deal.update` (price, mrp, discountPct, title, description) plus a `PriceHistory` row. The title and the last description paragraph were rewritten with the new price, the discount and the per-100 ml figure (₹32.50), dated 29 November 2026. The ₹ guard passed; decimal per-unit rates are excluded from it.
- **Prod:** #7314's page returns 200 and its Offer price reads 195.

## Checked, left unchanged

| id | Item | DB | PDP | Action |
|---|---|---|---|---|
| 13674 | Parachute Coco Nourish body lotion 600 ml (B0CG17DT8T) | ₹168 / ₹600 | ₹168 / ₹600 | Matches, no change |
| 17830 | Beardo Stronghold hair wax 100 g (B098XR65MP) | ₹120 / ₹400 | ₹120 / ₹400 | Matches. It was pushed in 11-28 but missing from the seen list, so it was added |

## Rejects and skips

| Group | Posts | Reason |
|---|---|---|
| Dealzone | Solimo kurta "start at", Milton, USPA briefs, Havells coupon, GAP | Category / coupon posts |
| SB Loots | GAP (Myntra), Ajio jeans, Milton, USPA shoes, HRX, Macroman, Levi's, Polo RL, GAP loot, Gear backpacks | Category / loot posts |
| CoolzTricks | Nykaa B1G1, Myntra Levi's sneakers, Ajio jeans, Milton, Havells, Macroman, Levi's, GAP, Wipro | Category / loot posts |
| Dealdost | Nykaa mCaffeine, B1G1, L'Oréal, Bath & Body, supplements (bitli.in) | Coupon / category posts |
| — | Larah by Borosil | `/s?` search page, not a single product |

## Freshness

- **IndexNow:** `indexnow-ping.mjs` for the 4 new slugs and the repriced slug → **HTTP 200**, 8 URLs.
- **Sitemap:** the deals child is the top-100 pinned set, so new deals are `noindex` by design.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** 5 ids added, 5,959 entries.

## CEO audit (about 00:49 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.21s, `/offers` 0.08s, `/blog` 0.57s, `/sitemap.xml` 0.05s, `/feed.xml` 0.08s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,240 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17846 / 17842 | Expected lag: the external tg-broadcast run picks up the 4 new rows |
| Posts on 11-29 (IST) | 1 / 514 total / coverless 0 | OK, the next CONTENT-SEO run (about 06:39 IST) brings it to 2 |
| Unpushed commits | 0 before this report | OK |
| Still open | 11-26 IST had 0 posts (outage gap, history). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
