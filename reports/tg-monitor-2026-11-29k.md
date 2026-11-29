# TELEGRAM-DEAL-MONITOR tick: 2026-11-29k (about 10:45 IST)

**Result:** **1 new deal pushed LIVE** (`count 1`, id 17872). One LIVE duplicate was **repriced** (#17209 Solimo casserole, ₹841 → ₹757, with a PriceHistory row), and one LIVE duplicate was re-read on the PDP and left unchanged. IndexNow returned **HTTP 200 for 5 URLs**.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (tab 0, healthy). Three groups had new posts since 11-29j.
- **Last post per group:**

  | Group | Last post |
  |---|---|
  | SB Loots | **10:27, Cello glass set of 6 (290ml) @264, new** |
  | Dealzone | **10:21, "120" (`link.amazon/B03k3SCcs`), new** |
  | CoolzTricks | **10:16, Solimo casserole set of 2 @757, new** |
  | ONLINE SHOPPING DEALS | 09:35, Sugar Free Gold, handled in 11-29j (#17867) |
  | INDIAN CHEAP DEALS | 08:51, RR geyser = #11191 |
  | Dealdost | 23:57, Boldfit duffel = #17845 |
  | Rogerkart | 20:15, Parachute shampoo via rogerkart.com |
  | Hidden Loot | 10:23, Swiggy |
  | IFS Tips | Thu |
  | OMG | Wed, credit card |
  | NonStopDeals | Oct 5 |

  Loot Deals 24x7 and Deal Dibba are still missing from the sidebar. Our RichDeals channel's last broadcast was 10:34 (#17871 Spacewood).

## Checked

Shortlinks were resolved with `curl -sL %{url_effective}`. PDPs were read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`, and the image from `colorImages`. No captcha.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| Cello glass set @264 | `amazn.lt/XcWqKKDB` → `/dp/B0H4H46BPR` (source tag `bhavesh015-21`) | ₹264, MRP ₹659, in stock, add-to-cart | **Pushed #17872** |
| Dealzone "120" | `link.amazon/B03k3SCcs` → `/dp/B098XR65MP` (source tag `glitzdeal05-21`) | ₹120, MRP ₹400, in stock | Already LIVE as #17830 Beardo Stronghold hair wax at ₹120 / ₹400. Unchanged |
| Solimo casserole @757 | `amzn.to/48Hoc34` → `/dp/B07P912R19` (source tag `al12m17-21`) | ₹757, MRP ₹1,699, in stock, add-to-cart | Already LIVE as #17209 at ₹841. **Repriced** to ₹757 / 55% off. A PriceHistory row was written; the title and description ₹ figure and discount were updated, and a stale ₹935 in howTo was fixed |

## Pushed

| id | ASIN | Item | Price | MRP | Off | Stock |
|---|---|---|---|---|---|---|
| 17872 | B0H4H46BPR | CELLO San Oasis Rocks glass set of 6, 290 ml | ₹264 | ₹659 | 60% | In stock |

- **Push:** `/admin/deals/bulk` returned 201 with `count 1`, `created:true`, `status:live`. A DB read confirms LIVE status, the price and the image.
- **Copy:** original description dated "checked on Amazon.in on 29 November 2026". No invented specs; the facts come from the PDP bullets. The ₹ guard passed, and the image returned 200 on a HEAD request.
- **Prod:** `/cello-san-oasis-rocks-glass-set-of-6-290ml-b0h4h46bpr` returns 200.

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the new slug plus #17209. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 5 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** 5,971 → 5,976 (2 ASINs and 3 shortlinks; B098XR65MP was already there).

## CEO audit (about 10:50 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.17s, `/offers` 0.11s, `/blog` 0.61s, `/sitemap.xml` 0.06s, `/feed.xml` 0.11s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,253 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17872 (just pushed) / 17871 | OK. #17872 is queued for the external broadcast cron |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met. CONTENT-SEO runs at about 12:39 IST |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). #9835's legacy title has an unclosed "(500ml" | Carried |
