# TELEGRAM-DEAL-MONITOR tick: 2026-11-28v (about 21:48 IST)

**Result:** **4 new deals went LIVE** (#17813–#17816, all Amazon). **1 stale LIVE duplicate was repriced** (#14714 Flora Planet plant set, ₹80 → ₹161) with a PriceHistory row. 3 candidates were rejected after a PDP read, and the category and older posts were skipped without one. IndexNow returned **HTTP 200** for 8 URLs (5 slugs plus 3 hub URLs).

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (tab 0). Groups with posts since 11-28u (about 20:55 IST) were opened with a trusted sidebar click and read with an evaluate over the message list. The `t.me/s` fallback was not needed.
- **Shortlinks:** `link.amazon`, `amzn.to` and `fkrt.cc` links were resolved before dedup. `amzn.to/49m2ulm` resolved to `/s?…rh=p_78:B0HK4P2QBL`, a single-ASIN filter, so that ASIN was verified.

## Pushed

| id | Deal | Store | Price | MRP | Off |
|---|---|---|---|---|---|
| 17813 | BSM Sports size 8 junior tennis cricket bat | Amazon | ₹169 | ₹1,299 | 87% |
| 17814 | Lifelong 2-in-1 moka pot 300 ml | Amazon | ₹999 | ₹1,390 | 28% |
| 17815 | BSB HOME 220 GSM flannel single-bed blanket (set of 2) | Amazon | ₹399 | ₹999 | 60% |
| 17816 | K2SQUARE lavender liquid detergent 5 L | Amazon | ₹199 | ₹1,199 | 83% |

- **Amazon check:** in-tab fetch in the logged-in Playwright tab. `#corePriceDisplay .a-price-whole`, M.R.P. from the `#centerCol` text, stock from `#availability` plus `#add-to-cart-button`. All 4 matched the post price exactly and were in stock.
- **Images:** 4/4 returned 200 on HEAD.
- **Dedup:** productId, slug suffix and affiliateUrl check found 0 hits for all 4 just before the push.
- **Push:** `201 count 4`, all 4 rows created LIVE. ₹ guard passed. Ids confirmed from the DB by slug.
- **Prod spot-check:** #17813 returns 200.

## LIVE duplicates repriced

| id | Item | Old | New | MRP | Off |
|---|---|---|---|---|---|
| 14714 | Flora Planet artificial plants in mini pots (set of 4) | ₹80 | ₹161 | ₹399 | 60% |

- **How:** `prisma.deal.update` (price, mrp, discountPct, title, description, howTo) plus a `PriceHistory` row. The ₹ guard passed. The slug and image were unchanged.

## Rejects and skips

| Item | Reason |
|---|---|
| B0FGJNQN1R Nilkamal Joyce Neo 4-door wardrobe | Drift: post ₹17,664, PDP ₹19,390 |
| OSCAR perfume combo (Flipkart PERGRV9V2GFQC2AT) | ld+json says OutOfStock at ₹780 (post said ₹199). EXPIRED #2893 stays expired |
| B0043M6F14 Pentax K-5 DSLR body | Post has no price to check drift against, and `#availability` is empty |
| SB beauty, SB geyser, Dealzone clothing, Dealdost Yoga Bar and Philips | Category posts |
| Plum lip balm, Boroplus shampoo | Already handled in 11-28u (#17797, #17796) |

## Freshness

- **IndexNow:** `indexnow-ping.mjs` for the 4 new slugs and the repriced slug → **HTTP 200**, 8 URLs.
- **Sitemap:** the deals child is the top-100 pinned set, so new deals are `noindex` by design.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** 8 ids added, 5,942 entries.

## CEO audit (about 21:48 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.43s, `/offers` 0.09s, `/blog` 0.55s, `/sitemap.xml` 0.07s, `/feed.xml` 0.08s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,210 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17816 / 17812 | Expected lag: the external tg-broadcast run picks up the 4 new rows |
| Posts on 11-28 (IST) | 2 (#643, #644) / coverless 0 | OK |
| Unpushed commits | 0 before this report | OK |
| Still open | 11-26 IST had 0 posts (outage gap, history). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
