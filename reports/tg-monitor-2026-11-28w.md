# TELEGRAM-DEAL-MONITOR tick: 2026-11-28w (about 22:48 IST)

**Result:** **5 new deals went LIVE** (#17819–#17823, all Amazon). **1 stale LIVE duplicate was repriced** (#16359 Philips 2.8 W candle bulb, ₹323 → ₹108) with a PriceHistory row. 1 post was skipped as already handled, and the category posts were skipped without a PDP read. IndexNow returned **HTTP 200** for 9 URLs (6 slugs plus 3 hub URLs).

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (tab 0). Groups with posts since 11-28v (about 21:48 IST) were opened with a trusted sidebar click and read with an evaluate over the message list. The `t.me/s` fallback was not needed.
- **SB Loots 10:35 PM message:** it did not load in the message list (the last loaded message was 10:18), so its three links and prices were taken from the sidebar text.
- **Shortlinks:** `amzn.to` links were resolved before dedup (CoolzTricks `amzn.to/4zNtjcS` → B0GHP9R3C9).

## Pushed

| id | Deal | Store | Price | MRP | Off |
|---|---|---|---|---|---|
| 17819 | Livpure Eterna 90 cm curved-glass chimney, 1400 m³/hr, BLDC, filterless | Amazon | ₹8,990 | ₹43,990 | 80% |
| 17820 | Grey laptop briefcase bag for college and office | Amazon | ₹699 | ₹999 | 30% |
| 17821 | BSB HOME cloudy printed mink single-bed blanket, 152 × 228 cm | Amazon | ₹449 | ₹999 | 55% |
| 17822 | Yogabar fermented yeast protein powder, chocolate, 2 kg (pack of 4) | Amazon | ₹2,999 | ₹4,596 | 35% |
| 17823 | Yogabar Pro Clean plant protein, unflavoured, 1.5 kg (pack of 3) | Amazon | ₹999 | ₹4,665 | 79% |

- **Amazon check:** in-tab fetch in the logged-in Playwright tab. `#corePriceDisplay .a-price-whole`, M.R.P. from the `#centerCol` text, stock from `#availability` plus `#add-to-cart-button`. All 5 were in stock with add-to-cart.
- **#17820 (post-coupon):** the post said ₹420 with "Apply 40% Off Coupon". 420 / 699 = 0.60, so the post quoted the price after the clip coupon. Published at the ₹699 buybox price; the description mentions the 40% clip coupon.
- **#17821:** the post had no price, only "Coupon Save 3% (₹13.47 off)". 3% of ₹449 = ₹13.47, which confirms the PDP price. The description mentions the 3% coupon.
- **#17819, #17822, #17823:** the PDP price matched the post price exactly.
- **#17821 vs #17815:** different listings. #17815 is the BSB HOME flannel set of 2; #17821 is the single mink blanket.
- **Images:** 5/5 returned 200 on HEAD.
- **Dedup:** productId, slug suffix and affiliateUrl check found 0 hits for all 5 just before the push.
- **Push:** `201 count 5`, all 5 rows created LIVE. ₹ guard passed. Ids confirmed from the DB by productId.
- **Prod spot-check:** #17819 returns 200.

## LIVE duplicates repriced

| id | Item | Old | New | MRP | Off |
|---|---|---|---|---|---|
| 16359 | PHILIPS 2.8 W LED frosted candle bulb, cool white 6500K, E27 | ₹323 | ₹108 | ₹160 (was null) | 32% |

- **Source:** CoolzTricks posted it at ₹359. The PDP read ₹108, M.R.P. ₹160, in stock with add-to-cart, so the post price was off and the DB's ₹323 was stale.
- **How:** `prisma.deal.update` (price, mrp, discountPct, title, description, howTo) plus a `PriceHistory` row. The ₹ guard passed. The slug and image were unchanged.
- **Prod:** the page's Offer price reads 108.

## Rejects and skips

| Item | Reason |
|---|---|
| B0GGHLBJL3 Saffola 25 g protein oats (SB Loots, ₹250) | Already in the seen list from an earlier tick |
| CoolzTricks Myntra posts | Category posts |

## Freshness

- **IndexNow:** `indexnow-ping.mjs` for the 5 new slugs and the repriced slug → **HTTP 200**, 9 URLs.
- **Sitemap:** the deals child is the top-100 pinned set, so new deals are `noindex` by design.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** 6 ids added, 5,948 entries.

## CEO audit (about 22:48 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.21s, `/offers` 0.08s, `/blog` 0.53s, `/sitemap.xml` 0.07s, `/feed.xml` 0.09s, `/api/deals` 0.08s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,217 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17823 / 17818 | Expected lag: the external tg-broadcast run picks up the 5 new rows |
| Posts on 11-28 (IST) | 2 (#643, #644) / coverless 0 | OK |
| Unpushed commits | 0 before this report | OK |
| Still open | 11-26 IST had 0 posts (outage gap, history). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
