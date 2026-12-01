# TG-MONITOR tick: 2026-12-01l (about 11:50 IST)

**Result:** **1 new deal LIVE** (#18105) and **3 reprices** (#952, #1110, #3262). The bulk push returned `201 count 1`, created. IndexNow returned **HTTP 200 for 7 urls** (4 slugs plus 3 hubs). All 4 pages return 200 on prod.

## Pushed (1)

| # | Deal | Source | Price | Verify |
|---|---|---|---|---|
| 18105 | Milton Marine 900 stainless steel water bottle, 880 ml, black (`B0FGXJQ9KF`) | ONLINE SHOPPING DEALS (11:44 AM), `/gp/product` link | ₹193, MRP ₹490 (61% off) | Playwright PDP: `.a-price-whole` 193, `.basisPrice` ₹490, `#availability` in stock, add to cart present |

- **Affiliate:** source tag `vivek123034-21` replaced; `/dp/B0FGXJQ9KF?tag=ashoksachdev-21`.
- **Copy:** capacity and material only, both from the PDP title. No claims beyond it. The script checked that every ₹ amount in the copy equals the price or the MRP.
- **Image:** `#landingImage` id `61S0LHvnrnL`, clean URL, HEAD 200.
- **Dedup:** not in `tg-multi-seen.json`, and no DB row matched by `productId`, by `affiliateUrl` or by `slug`.

## Repriced (3)

| # | Deal | Was | Now | Verify |
|---|---|---|---|---|
| 1110 | Set Wet ICE & FIRE perfume for men, 100 ml x 2 (`B0F6D57KHJ`) | ₹287, no MRP | ₹359, MRP ₹1,198 (70% off) | CoolzTricks (10:45 AM) reposted it. PDP 359 / ₹1,198, in stock, add to cart present |
| 3262 | Smart & Handsome face wash, 150 g (`B0B4GYZ4FR`) | ₹123, MRP ₹325 | ₹137, MRP ₹379 (64% off) | CoolzTricks (10:54 AM) reposted it. PDP 137 / ₹379, in stock, add to cart present |
| 952 | Samsung Galaxy 45W travel adaptor, without cable (`B0DSFTRX77`) | ₹649 (81% off) | ₹665, MRP ₹3,499 (81% off) | Dealzone (11:16 AM) said ₹660. The PDP reads 665, so the PDP price was used. In stock, add to cart present |

- Each reprice wrote a `PriceHistory` row, so `priceValidUntil` stays fresh.
- #1110: the stale scraped title ("…Long La at ₹287") and its generic description were rewritten with the new price and the 70% discount.
- #952: the ₹649 in the title, description and steps was rewritten to ₹665.
- #3262: the copy has no ₹ amount, so only the price, MRP and discount fields changed.
- Slugs were left unchanged on all three, so the old URLs still work.

## Skipped

| Candidate | Reason |
|---|---|
| Myntra `47563542` (CoolzTricks 10:59 AM, "3600", `myntr.in` shortlink) | It is a GUESS handbag. The PDP lists it at ₹22,000 with `available:false`, so the price is off and it is out of stock |
| UCB 3-in-1 bottle set (`B0G4N8ZPZX`) | Already LIVE as #17304 at the same ₹399 |
| CoolzTricks "From 149" | Resolves to an `/s?` search page |
| Pinacolada (Myntra) | Multi-product |
| CoolzTricks loot master link | Not a single product |
| SB Loots Unibic / Sunfeast cookies | Multi-product grocery |
| Zepto, Swiggy, credit card posts | Not single-product |

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile. Playwright was healthy, so the fallback was not needed.

| Group | Newest post | Verdict |
|---|---|---|
| ONLINE SHOPPING DEALS (11:44 AM) | Milton Marine 900 bottle | **Pushed #18105** |
| CoolzTricks (10:45–10:59 AM) | Set Wet, Smart & Handsome, GUESS bag, "From 149", loot link | **Repriced #1110 and #3262**, the rest skipped |
| Dealzone (11:16 AM) | Samsung 45W adaptor | **Repriced #952** |
| SB Loots And Deals | Unibic / Sunfeast cookies | Skip, multi-product grocery |
| Rogerkart, Dealdost, INDIAN CHEAP DEALS | Unchanged | Already seen |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS | Zepto, Swiggy, credit card | Skip |
| NonStopDeals | Stale | Skip |

`data/tg-multi-seen.json` went from 6,304 to 6,307 entries. The other ids this tick were already in it.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (4 slugs): **HTTP 200, 7 urls** |
| Sitemap | ISR, at most 30 min stale. These deals are outside the top-100 index set, so they are noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,482 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18105 (this tick); cursor 18104. The external broadcast cron will pick up #18105 on its next run | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The og:image thumb-id fallback recovered 20 of 35 ids in ingest 12-01f.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
