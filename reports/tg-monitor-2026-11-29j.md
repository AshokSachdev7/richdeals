# TELEGRAM-DEAL-MONITOR tick: 2026-11-29j (about 09:45 IST)

**Result:** **2 new deals pushed LIVE** (`count 2`, ids 17867–17868). Two LIVE duplicates were reposted, re-read on the PDP, and left unchanged. One coupon post that linked to a multi-product search page was skipped. IndexNow returned **HTTP 200 for 5 URLs**.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (tab 0, healthy). The four groups with new posts were opened with trusted clicks and their last 12 messages scraped: SB Loots, ONLINE SHOPPING DEALS, Dealzone and INDIAN CHEAP DEALS. Their older messages were loot, multi-product, sale-hub or brand-wide posts (Milton, Levi's, GAP, Libas, USPA, Havells, Larah, sale-live links), or items handled overnight.
- **Last post per group:**

  | Group | Last post |
  |---|---|
  | SB Loots | **09:43, "BUY -" (`amazn.lt/5B1M7npe`), new** |
  | ONLINE SHOPPING DEALS | **09:35, Sugar Free Gold ₹132; 09:33, ANTIL'S lash kit ₹282, new** |
  | Dealzone | **09:33, Saffola "up to 50% off" coupon, new** |
  | INDIAN CHEAP DEALS | **08:51, RR geyser 25L ₹5,749, new** |
  | CoolzTricks | 01:00, Cocosutra, rejected in 11-29b |
  | Dealdost | 23:57, Boldfit duffel = #17845 |
  | Rogerkart | 20:15, Parachute shampoo via rogerkart.com |
  | Hidden Loot | 10:23, Swiggy |
  | IFS Tips | Thu |
  | OMG | Wed |
  | NonStopDeals | Oct 5 |

  Loot Deals 24x7 and Deal Dibba are still missing from the sidebar. Our RichDeals channel's last broadcast was 09:04 (#17866 Gesto).

## Checked

Shortlinks were resolved with `curl -sL %{url_effective}`. PDPs were read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`, and the image from `colorImages`. No captcha.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| SB Loots "BUY -" | `amazn.lt/5B1M7npe` → `/dp/B08BD7BZBG` (source tag `bhavesh015-21`) | Same ASIN as the Sugar Free post | Merged with the row below |
| Sugar Free Gold ₹132 | `link.amazon/B0cnRSdY1` → `/dp/B08BD7BZBG` | ₹132, MRP ₹298, in stock, add-to-cart | **Pushed #17867** |
| Growgether baby wipes ₹289 (00:47, not handled overnight) | `link.amazon/B0iJnBxaS` → `/dp/B0F9NYBVM6` | ₹289, MRP ₹1,495, in stock, add-to-cart, landing variant "72 count (Pack of 5)". The page also offers an extra 2% coupon; we list the pre-coupon price | **Pushed #17868** |
| ANTIL'S lash kit ₹282 | `link.amazon/B05s48trS` → `/dp/B0HNGHV4FL` | ₹282, MRP ₹999, in stock | Already LIVE as #17850 at ₹282 / ₹999. Unchanged |
| RR geyser 25L ₹5,749 | `link.amazon/B0gERU1zc` → `/dp/B0D8LH326T` | ₹5,749, MRP ₹13,500, in stock | Already LIVE as #11191 at ₹5,749 / ₹13,500. Unchanged |
| Saffola coupon | `link.amazon/B0iUfGryD` → `/s?hidden-keywords=` (6 ASINs) | Not read | Skipped, multi-product search page |

## Pushed

| id | ASIN | Item | Price | MRP | Off | Stock |
|---|---|---|---|---|---|---|
| 17867 | B08BD7BZBG | Sugar Free Gold low-calorie sweetener, 100 sachets, pack of 2 | ₹132 | ₹298 | 56% | In stock |
| 17868 | B0F9NYBVM6 | Growgether water baby wipes, 72 count, pack of 5 | ₹289 | ₹1,495 | 81% | In stock |

- **Push:** `/admin/deals/bulk` returned 201 with `count 2`, both `created:true`, both `status:live`. A DB read confirms LIVE status, the price, the MRP and the image on each row.
- **Copy:** original descriptions dated "checked on Amazon.in on 29 November 2026". No invented specs; the pack facts come from the PDP bullets. The ₹ guard passed, and each image returned 200 on a HEAD request.
- **Prod:** `/sugar-free-gold-…-b08bd7bzbg` returns 200.

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the 2 slugs. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 5 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** 5,962 → 5,971 (3 ASINs and 6 shortlinks).

## CEO audit (about 09:55 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.17s, `/offers` 0.10s, `/blog` 0.51s, `/sitemap.xml` 0.06s, `/feed.xml` 0.08s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,251 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17868 (just pushed) / 17866 | OK. #17867–17868 are queued for the external broadcast cron |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met. CONTENT-SEO runs at about 12:39 IST |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides) | Carried |
