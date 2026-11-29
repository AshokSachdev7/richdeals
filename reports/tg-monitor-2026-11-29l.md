# TELEGRAM-DEAL-MONITOR tick: 2026-11-29l (about 11:50 IST)

**Result:** **9 new deals pushed LIVE** (`count 9`, ids 17875–17883). One LIVE duplicate was **repriced** (#17643 SignoraWare round dinner set, ₹1,144 → ₹1,065, with a PriceHistory row), and one LIVE duplicate matched the PDP and was left unchanged. Three posts were skipped as unavailable on the PDP. IndexNow returned **HTTP 200 for 13 URLs**.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (tab 0, healthy). Four groups had new posts since 11-29k. Their recent messages were scraped from the open chats.
- **Last post per group:**

  | Group | Last post |
  |---|---|
  | SB Loots | **11:36, new** (10 single-product Amazon links) |
  | ONLINE SHOPPING DEALS | **11:19, new** |
  | CoolzTricks | **11:10, new** |
  | Dealzone | **11:00, new** |
  | INDIAN CHEAP DEALS | 08:51, RR geyser = #11191 |
  | Dealdost | 23:57, Boldfit duffel = #17845 |
  | Rogerkart | 20:15, Parachute shampoo via rogerkart.com |
  | Hidden Loot | 10:23, Swiggy |
  | IFS Tips | Thu |
  | OMG | Wed |
  | NonStopDeals | Oct 5 |

  Loot Deals 24x7 and Deal Dibba are still missing from the sidebar. Our RichDeals channel's last broadcast was 11:09 (#17874).

## Checked

19 shortlinks were resolved with `curl -sL %{url_effective}` into 15 ASINs and 1 Myntra item. PDPs were read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`, and the image from `colorImages` keyed by `landingAsinColor`. No captcha.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| SB Loots `amazn.lt/vOJKdvF2` | B0B21P5H1R Pigeon chopper | ₹450 / ₹1,195, in stock. The channel's ₹405 was after a 10% coupon | **Pushed #17875** |
| SB Loots `amazn.lt/H8JjHiYZ` | B07JC1GMJV CELLO Infuse bottles | ₹349 / ₹498, in stock. The channel's ₹200 was stale | **Pushed #17876** |
| SB Loots `amazn.lt/jM59PzEp` | B07G43LZHH Larah Diana dinner set | ₹1,063 / ₹3,020, in stock | **Pushed #17877** |
| SB Loots `amazn.lt/t9f2H1z7` | B0FJMLGM2C ATTRO Kitty Kart lunch box | ₹299 / ₹699, in stock. The channel said ₹137. This is a different ASIN from expired #17462 (B0H7B1BDXV) | **Pushed #17878** |
| SB Loots `amazn.lt/QidkOKPg` + CoolzTricks `link.amazon/B03NgRNXU` | B0G81B45DC Treo Aurelia Lunis set of 18 | ₹987 / ₹2,545, in stock. It was in the seen list but not in the DB | **Pushed #17879** |
| SB Loots `amazn.lt/xB7BlGmX` + CoolzTricks `link.amazon/B06bgjnGZ` | B00JJH0M12 SignoraWare square set, 21 pcs | ₹975 / ₹2,489, in stock | **Pushed #17880** |
| SB Loots `amazn.lt/B74yyZT5` | B0DNM9NQ26 Kwality Choco Flakes 1.2 kg | ₹267 / ₹699, in stock | **Pushed #17881** |
| ONLINE SHOPPING DEALS `link.amazon/B0gLUA5lr` | B01684OHW8 Prestige milk pan 1.5 L | ₹573 / ₹1,290, in stock | **Pushed #17882** |
| CoolzTricks `link.amazon/B0b9vn9TI` | B0HK7Y7BYQ Schneider 240 L fridge | ₹27,490 / ₹37,990, in stock. The channel's ₹23,865 was after the coupon and a bank offer | **Pushed #17883** |
| SB Loots `amazn.lt/ZnudvLDR` + CoolzTricks `link.amazon/B0eQnE8U5` | B00JJH0DJS SignoraWare round set, 31 pcs | ₹1,065 / ₹3,499, in stock | Already LIVE as #17643 at ₹1,144. **Repriced** to ₹1,065 / 70% off. A PriceHistory row was written, and the ₹ figure, discount and check date were updated in the title, description and howTo |
| Everyuth lotion | B09DD4WD7W | ₹156 / ₹625 | Already LIVE as #4541 at the same price. Unchanged |
| SB Loots `amazn.lt/9HOFYXbA` | B09GWR9S2H Veeba ketchup 900 g | ₹83 / ₹99, only 16% off | Skipped: low-ticket FMCG with a weak discount |
| Del Monte ketchup | B07F26ZS1K | No availability text, no add-to-cart | Skipped, unavailable |
| Baidyanath Chyawanprash 1.2 kg | B00I5CZT92 | No core price, no add-to-cart, and the landing variant is 950 g | Skipped, unavailable |
| Dealzone `link.amazon/B08CF6N17` | B01J60JWXK OSHEA Sheasoft lotion | No price, no add-to-cart | Skipped, unavailable |
| Myntra `myntr.in/HYolgH` | 30827600 Himalaya combo | Not verified | Skipped |
| Myntra Pluss, Ajio Reebok/Puma, USPA, Loot 99 | Brand-wide or category pages | Not read | Skipped, not a single product |

## Pushed

| id | ASIN | Item | Price | MRP | Off | Stock |
|---|---|---|---|---|---|---|
| 17875 | B0B21P5H1R | Pigeon Zoom electric chopper 250 ml, blue, 30 W | ₹450 | ₹1,195 | 62% | In stock |
| 17876 | B07JC1GMJV | CELLO Infuse water bottle, set of 2 × 800 ml | ₹349 | ₹498 | 30% | In stock |
| 17877 | B07G43LZHH | Larah by Borosil Diana opalware dinner set, 19 pcs | ₹1,063 | ₹3,020 | 65% | In stock |
| 17878 | B0FJMLGM2C | ATTRO Kitty Kart 3-compartment lunch box, 800 ml | ₹299 | ₹699 | 57% | In stock |
| 17879 | B0G81B45DC | Treo by Milton Aurelia Lunis opalware dinner set of 18 | ₹987 | ₹2,545 | 61% | In stock |
| 17880 | B00JJH0M12 | SignoraWare BPA-free square dinner set, 21 pcs, yellow | ₹975 | ₹2,489 | 61% | In stock |
| 17881 | B0DNM9NQ26 | Kwality Choco Flakes 1.2 kg | ₹267 | ₹699 | 62% | In stock |
| 17882 | B01684OHW8 | Prestige hard-anodised milk pan 1.5 L / 16 cm, glass lid | ₹573 | ₹1,290 | 56% | In stock |
| 17883 | B0HK7Y7BYQ | Schneider 240 L 2-star convertible frost-free fridge SRF-2522CMS | ₹27,490 | ₹37,990 | 28% | In stock |

- **Push:** `/admin/deals/bulk` returned 201 with `count 9`, all 9 `created:true`, all `status:live`. A DB read confirms LIVE status, the price, the MRP and the image on each row.
- **Copy:** original descriptions dated "checked on Amazon.in on 29 November 2026". No invented specs; the facts come from the PDP titles. The ₹ guard passed, and each image returned 200 on a HEAD request.
- **Prod:** `/pigeon-zoom-electric-chopper-250ml-blue-b0b21p5h1r` returns 200.

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with the 9 new slugs plus #17643. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 13 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** 5,976 → 6,004 (15 ASINs, 13 shortlinks).

## CEO audit (about 11:50 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.18s, `/offers` 0.08s, `/blog` 0.59s, `/sitemap.xml` 0.07s, `/feed.xml` 0.11s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,264 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17883 (just pushed) / 17874 | OK. #17875–17883 are queued for the external broadcast cron |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met. CONTENT-SEO runs at about 12:39 IST |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). #9835's legacy title has an unclosed "(500ml". The IFS redirector is flapping (8/110) | Carried |
