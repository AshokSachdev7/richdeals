# TELEGRAM-DEAL-MONITOR tick: 2026-11-29n (about 13:45 IST)

**Result:** **0 new deals.** Every candidate was already a LIVE deal. One of them had moved on the PDP and was **repriced**: #1503 POND'S Bright Beauty went from ₹180 to ₹240. Four others matched the PDP and were left unchanged. IndexNow returned **HTTP 200 for 4 URLs**.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (healthy, no fallback needed). New posts since 11-29m came from CoolzTricks, Dealzone and SB Loots. The other 10 groups showed older posts (already seen) or non-Amazon promos.
- **Shortlinks:** 5 were resolved with `curl -sL %{url_effective}`. Two older link.amazon codes (Prestige milk pan, RR geyser) were already in the seen list.

## Checked

PDPs were read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`. No captcha.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| CoolzTricks `amzn.to/4jiOtcR` (₹249) | B0C627BWQC GO DESi peanut chikki bar, 50 pcs | ₹249 / ₹350, in stock | #921 matches. Unchanged |
| Dealzone `link.amazon/B03yWoXum` (₹180) | B08NYD1GGK POND'S Bright Beauty face wash 200 g | **₹240** / ₹515, in stock | #1503 was LIVE at ₹180. **Repriced** to ₹240 (53% off). The channel price no longer holds |
| Dealzone `link.amazon/B09HxSQf9` (₹239) | B08PQ6VWPT POND'S Pure Detox face wash 200 g | ₹239 / ₹615, in stock | #642 matches. Unchanged |
| Dealdost `amzn.to/3UU5yBS` (₹499) | B0G586RJCC Boldfit crossbody gym duffel bag | ₹499 / ₹1,199, in stock | #17845 matches. Unchanged |
| Rogerkart `rogerkart.com/r/M9zEGsQ` (₹245 after coupon) | B0GQV895L5 Parachute Advansed protein shampoo 1.2 L | ₹499 / ₹1,299, in stock | #2985 matches the PDP price. The ₹245 is a post-coupon figure. Already in the seen list. Unchanged |
| SB Loots (Myntra beauty round-up) | `myntr.it` links | Not read | Skipped, multi-product |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS | Swiggy coupon, Instamart, credit card | Not read | Skipped, not a store product |

## Repriced

Updated with `prisma.deal.update`: price, MRP and discount, plus the title, description and howTo with the new ₹ figure. The ₹ guard passed. A `PriceHistory` row was added so `priceValidUntil` stays fresh. The slug was not changed.

| id | Before | After |
|---|---|---|
| 1503 | ₹180 / ₹515 (65%) | ₹240 / ₹515 (53%) |

- **Prod:** `/ponds-bright-beauty-spot-less-face-wash-200g-b08nyd1ggk` returns 200.

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the 1 repriced slug. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 4 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** 6,024 → 6,028 (4 new shortlinks).

## CEO audit (about 13:47 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.21s, `/offers` 0.08s, `/blog` 0.72s, `/sitemap.xml` 0.09s, `/feed.xml` 0.20s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,276 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17895 / 17895 | OK, caught up |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met. Next CONTENT-SEO run at about 18:39 |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is flapping (0/3 at 11-29g) | Carried |
