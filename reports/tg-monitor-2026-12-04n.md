# TG-MONITOR tick — 2026-12-04n (~13:47 IST)

**Result:** I read all 13 groups from the Playwright richDeals sidebar in one eval. 5 new links turned up. 2 resolved to a single Amazon product, and **both were rejected for price drift. 0 pushed.** IndexNow was not run because nothing was pushed. **This was the last TG cron run:** job 39fa5754 (`37 * * * *`) hit its 7-day expiry and was deleted by the scheduler. It was not recreated; the owner can say "restore all crons".

## Funnel

| Stage | Count |
|---|---|
| Groups in `data/tg-groups.json` | 13 |
| New links vs seen file | 5 (`link.amazon/B0851cGrx`, `rogerkart.com/r/9sbG4A2`, `myntr.it/0pk32gD`, `myntr.it/a9fXjbM`, `fkrt.co/jj90I9`) |
| Resolved to a single product | 2 (both Amazon) |
| Already in the DB (pid) | 0 |
| Price-verified PASS | 0 |
| Rejected | 2 (price drift) |
| Pushed | **0** |

## Pushed

None.

## Rejected

- **Cantabil Casual Sliders, B0FS1M5CF9** (ONLINE SHOPPING DEALS, `link.amazon/B0851cGrx`): the post says ₹327 but `#corePriceDisplay .a-price-whole` shows ₹549 (MRP ₹1,099, variant Black_6, in stock, add-to-cart present, no clip coupon). Price drift.
- **Just Herbs Luxe Infinite Glow Hydrating Foundation (Toffee), B0GC61P1RZ** (Rogerkart, `rogerkart.com/r/9sbG4A2`, source tag `rogerkart-21`): the post says ₹133 but the PDP shows ₹389 (MRP ₹1,299, "In stock", add-to-cart present, no clip coupon). Price drift. The Rogerkart redirect is JavaScript, so curl could not resolve it; a Playwright tab with a ~5s wait did.

## Skipped

- INDIAN CHEAP DEALS: RR Geyser 25L, `link.amazon/B0gERU1zc` → B0D8LH326T, already seen.
- SB Loots (`myntr.it/0pk32gD`) and Dealzone (`myntr.it/a9fXjbM`): Myntra category posts.
- Hidden Loot (`fkrt.co/jj90I9`): multi-product.
- Dealdost: a loot post, already seen.
- CoolzTricks: newest post already seen (#12628 was repriced in 04m).
- IFS Tips (Zepto), OMG (credit-card promo), NonStopDeals (category).
- Deal Dibba, Loot Deals 24x7: not in the visible rows.

Seen file: 5 entries appended, 6,427 entries now.

## CEO audit (~13:47 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,752 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18374, 73 min old | OK |
| Posts | 525, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30 to 12-04 = 2 each (12-04: #656, #657) | OK |
| Crons | **5/9.** CronList: CONTENT-SEO `9 */6`, AI-OVERVIEW `9 11 * * 3`, desidime `13 */2`, SCHEMA-AUDIT `9 4`, SEO-AUDIT-FIX `28 5`. Expired at 7 days and not recreated: TG 39fa5754, INDEXNOW 2096fc2b, SITEMON a69a0b77, IFS f2d3ad35 | FLAG |
| Unpushed commits | 0 before this report | OK |

## Rot flagged

- **No automatic TG, IFS, SITEMON or INDEXNOW ticks from now on.** Only desidime still ingests deals on a schedule. The owner can say "restore all crons" to bring all four back.

## Still open (carried)

- **Reprice the top-100 pins and write PriceHistory rows: 4 pins pass 7 days on 12-05, 82 on 12-06.**
- The IFS 12-04e tick did not ship. The 38 resolved ASINs are in the session scratchpad (`ifs-asin-res.json`).
- The IFS redirector is dead. The thumb-id fallback only works for Amazon.
- Only about 6 of the 13 Telegram groups are active.
- `affiliate()` nulls DesiDime Flipkart `/a/p/b?pid=` URLs.
- #2012 has a broken Flipkart URL (it is un-pinned and noindex).
- Prod has no REVALIDATE_SECRET. Adding one touches credentials, so it is the owner's call.
