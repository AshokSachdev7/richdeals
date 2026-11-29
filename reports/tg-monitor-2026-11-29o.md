# TELEGRAM-DEAL-MONITOR tick: 2026-11-29o (about 14:50 IST)

**Result:** **1 new deal pushed LIVE** (`count 1`, #17899 RENEE sunscreen). One LIVE duplicate, #52 Secret Temptation, matched the PDP price; its missing MRP was filled in. One post was skipped because it resolved to a search page. IndexNow returned **HTTP 200 for 5 URLs**.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (healthy, no fallback needed). New posts since 11-29n came from CoolzTricks, ONLINE SHOPPING DEALS and Dealzone. The other groups showed older posts (already seen) or non-store promos.
- **Shortlinks:** 3 new codes were resolved with `curl -sL %{url_effective}`.

## Checked

PDPs were read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`. No captcha.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| ONLINE SHOPPING DEALS `link.amazon/B03eYOIOb` (₹387) | B0D8L6633M RENEE pore-minimizing sunscreen SPF 70, 50 ml ×3 | ₹387 / ₹975, in stock | **Pushed #17899** |
| CoolzTricks `amzn.to/4f5KlM5` (₹100) | B071ZQ2MZ1 Secret Temptation Te Amo Aqua body spray 120 ml | ₹100 / ₹250, in stock | #52 was LIVE at ₹100 with no MRP. **MRP filled** (60% off) |
| Dealzone `link.amazon/B05Uq6MvJ` (Gear backpacks) | `/s?i=luggage…` search page | Not read | Skipped, not a single product |
| SB Loots (Myntra Rayban round-up) | `myntr.it` | Not read | Skipped, multi-product |
| INDIAN CHEAP DEALS (RR geyser), Dealdost, Rogerkart | | | Already seen |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS | Swiggy, Instamart, credit card | Not read | Skipped, not a store product |

## Pushed

| id | ASIN | Item | Price | MRP | Off | Stock |
|---|---|---|---|---|---|---|
| 17899 | B0D8L6633M | RENEE Pore Minimizing Sunscreen SPF 70 with 2% Niacinamide, 50 ml (Pack of 3) | ₹387 | ₹975 | 60% | In stock |

- **Push:** `/admin/deals/bulk` returned 201 with `count 1`, `created:true`, `status:live`.
- **Copy:** original description dated "checked on Amazon.in on 29 November 2026". The facts come from the PDP title only. The ₹ guard passed, and the image returned 200 on a HEAD request.
- **Prod:** `/renee-pore-minimizing-sunscreen-spf-70-niacinamide-50ml-pack-of-3-b0d8l6633m` returns 200.

## Updated

Updated with `prisma.deal.update`: MRP, discount and image, plus a rewritten title, description and howTo with ₹100/₹250. The ₹ guard passed. A `PriceHistory` row was added. The slug was not changed.

| id | Before | After |
|---|---|---|
| 52 | ₹100 / no MRP | ₹100 / ₹250 (60%) |

- **Prod:** `/secret-temptation-te-amo-aqua-perfume-body-spray-for-women-120-ml` returns 200.

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the 1 new slug and the 1 updated slug. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 5 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** 6,028 → 6,031 (3 new shortlinks).

## CEO audit (about 14:52 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.19s, `/offers` 0.09s, `/blog` 0.62s, `/sitemap.xml` 0.06s, `/feed.xml` 0.08s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,280 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17899 / 17898 | OK. The cursor lags by 1, the deal pushed this tick. The external cron catches up |
| Posts on 11-29 (IST) | 2 / 515 total | OK, rule met. Next CONTENT-SEO run at about 18:39 |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is flapping (0/3 at 11-29g) | Carried |
