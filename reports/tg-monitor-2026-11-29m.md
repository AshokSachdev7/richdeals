# TELEGRAM-DEAL-MONITOR tick: 2026-11-29m (about 12:45 IST)

**Result:** **2 new deals pushed LIVE** (`count 2`, ids 17894–17895). Four LIVE duplicates had moved on the PDP and were **repriced** with a PriceHistory row each (#1816, #1503, #642, #4096). Five more LIVE duplicates matched the PDP and were left unchanged. Five posts were skipped because they resolved to category or search pages. IndexNow returned **HTTP 200 for 9 URLs**.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (healthy, no fallback needed). New posts since 11-29l came from SB Loots, CoolzTricks, Dealzone and a Mackly/Saffola brand round-up. The other groups had nothing new.
- **Shortlinks:** 17 were resolved with `curl -sL %{url_effective}`. That gave 11 ASINs; the other 5 links went to category or search pages.

## Checked

PDPs were read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`, and the image from `colorImages`. No captcha.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| SB Loots `amazn.lt/IjXa6L3B` | B0CXTG2STS TIMEX couple watch set | ₹3,389 / ₹6,695, in stock | **Pushed #17894** |
| SB Loots `amazn.lt/5v7S5JQb` | B0H7X6PW4B Amazon Basics travel neck pillow combo | ₹301 / ₹1,199, in stock | **Pushed #17895** |
| SB Loots `amazn.lt/MwCNPagE` | B0FBKCFSKY Fytika sea buckthorn juice 300 ml | ₹549 / ₹999 | #1816 was LIVE at ₹456. **Repriced** to ₹549 (45% off). The stale "Apply 20% Coupon" line was dropped |
| CoolzTricks `amzn.to/4B0cCfh` | B08NYD1GGK POND'S Bright Beauty face wash 200 g | ₹180 / ₹515 | #1503 was LIVE at ₹202 with no MRP. **Repriced** to ₹180 (65% off), and the MRP and howTo were filled in |
| CoolzTricks `amzn.to/4fXmJcI` | B08PQ6VWPT POND'S Pure Detox face wash 200 g | ₹239 / ₹615 | #642 was LIVE at ₹209. **Repriced** to ₹239 (61% off) |
| CoolzTricks `amzn.to/49mPVGt` | B0DZ35JC3D POND'S Hydra Miracle gel 200 g | ₹284 / ₹710 | #4096 was LIVE at ₹255 with no MRP. **Repriced** to ₹284 (60% off), and the MRP was filled in |
| CoolzTricks `link.amazon/B0eYjnwgq` | B0FMS2GT7N Skechers GO Run Consistent | ₹2,082 / ₹4,999, only 2 left | #17889 matches. Unchanged |
| Dealzone and SB Loots (3 links) | Livpure #17819, Parachute Coco Nourish #13674, Parachute Cocoa Repair #7314 | ₹8,990, ₹168, ₹195 | Match. Unchanged |
| SB Loots | Zebronics mouse #6035 | ₹98 vs ₹99 in the DB | Within ₹1. Unchanged |
| Mackly ×4 (`amazn.lt/79onZnhx`, `amazn.lt/yoS0DF8g`, `amzn.to/4zHZ1bv`, `amzn.to/4jlzpuU`) | `/b?node=` category pages | Not read | Skipped, not a single product |
| Saffola `amzn.to/4Ct10mP` | `/s?hidden-keywords` search page | Not read | Skipped, not a single product |

## Pushed

| id | ASIN | Item | Price | MRP | Off | Stock |
|---|---|---|---|---|---|---|
| 17894 | B0CXTG2STS | TIMEX analogue couple watch set, round dial, silver | ₹3,389 | ₹6,695 | 49% | In stock |
| 17895 | B0H7X6PW4B | Amazon Basics memory-foam travel neck pillow with eye mask and ear plugs, grey | ₹301 | ₹1,199 | 75% | In stock |

- **Push:** `/admin/deals/bulk` returned 201 with `count 2`, both `created:true`, both `status:live`.
- **Copy:** original descriptions dated "checked on Amazon.in on 29 November 2026". No invented specs; the facts come from the PDP titles. The ₹ guard passed, and each image returned 200 on a HEAD request.
- **Prod:** `/timex-analog-couple-watch-set-round-dial-b0cxtg2sts` returns 200.

## Repriced

All four were updated with `prisma.deal.update`: price, MRP and discount, plus a rewritten title, description and howTo carrying the new ₹ figures and the 29 November 2026 check date. The ₹ guard passed on each. Each got a `PriceHistory` row so `priceValidUntil` stays fresh. Slugs were not changed, so the old URLs still resolve.

| id | Before | After |
|---|---|---|
| 1816 | ₹456 / ₹999 (54%) | ₹549 / ₹999 (45%) |
| 1503 | ₹202 / no MRP | ₹180 / ₹515 (65%) |
| 642 | ₹209 / ₹615 (66%) | ₹239 / ₹615 (61%) |
| 4096 | ₹255 / no MRP | ₹284 / ₹710 (60%) |

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the 2 new slugs and the 4 repriced slugs. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 9 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** 6,004 → 6,024 (20 new ASINs and shortlinks).

## CEO audit (about 12:49 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.25s, `/offers` 0.09s, `/blog` 0.60s, `/sitemap.xml` 0.06s, `/feed.xml` 0.08s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,276 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17895 / 17895 | OK, the cursor has already caught up |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is flapping (8/110) | Carried |
