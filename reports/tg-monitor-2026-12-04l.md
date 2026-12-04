# TG-MONITOR tick — 2026-12-04l (~11:47 IST)

**Result:** I read all 13 groups from the Playwright richDeals sidebar in one eval. 4 new shortlinks turned up. 2 resolved to a single Amazon product: 1 was rejected for price drift and 1 was a duplicate whose price had not changed. **0 new deals pushed and 0 repriced, so IndexNow was not run** (nothing to ping).

## Funnel

| Stage | Count |
|---|---|
| Groups in `data/tg-groups.json` | 13 |
| New shortlinks vs seen file | 4 (`amazn.lt/rpmP08iu`, `link.amazon/B0hz9PknQ`, `myntr.in/yxLndL`, `fktr.in/z035rwo`) |
| Resolved to a single product | 2 (both Amazon) |
| Already in the DB (pid) | 1 (#3498) |
| Price-verified PASS | 0 new, 1 dup unchanged |
| Rejected | 1 (B0FFZNMKKG, price drift) |
| Pushed | **0** |

## Pushed

None.

## Dup re-verify

| Deal | pid | DB ₹ | PDP ₹ | Action |
|---|---|---|---|---|
| #3498 boAt Aavante 2.1 1200 soundbar | B0F5BDTR4K | 3,999 | 3,999 (MRP 18,990), "In stock", add-to-cart present | Unchanged. Source: SB Loots `amazn.lt/rpmP08iu`. |

## Rejected

- Lux Karishma cotton panty, B0FFZNMKKG (ONLINE SHOPPING DEALS, `link.amazon/B0hz9PknQ`): the post says ₹209 but `#corePriceDisplay .a-price-whole` shows ₹555 (MRP ₹820, "Only 5 left in stock", add-to-cart present). Price drift.

## Skipped

- CoolzTricks (`myntr.in/yxLndL`): a Myntra afnan-perfume search page, not a product.
- Dealzone (`fktr.in/z035rwo`): Flipkart `/a/p/itm0ac50b88b06cb`, a SuperCoin + bank-offer loot post with no pid.
- Rogerkart, INDIAN CHEAP DEALS, NonStopDeals: newest post already seen.
- Dealdost: Himalaya Baby, multi-product.
- Hidden Loot: 4× fkrt.co, multi-product.
- IFS Tips: a Zepto search link.
- OMG: a credit-card promo.
- Deal Dibba, Loot Deals 24x7: not in the visible rows.

Seen file: 6 entries appended, 6,415 entries now.

## CEO audit (~11:47 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,747 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18369, 60 min old | OK |
| Posts | 525, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30 to 12-04 = 2 each | OK |
| Crons | 9/9 (CronList matches the roster) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins and write PriceHistory rows: 4 pins pass 7 days on 12-05, 82 on 12-06.**
- The IFS 10:53 tick did not ship. The 12:53 IFS cron covers it.
- The IFS redirector is dead. The thumb-id fallback only works for Amazon.
- Only about 6 of the 13 Telegram groups are active.
- `affiliate()` nulls DesiDime Flipkart `/a/p/b?pid=` URLs.
- #2012 has a broken Flipkart URL (it is un-pinned and noindex).
- Prod has no REVALIDATE_SECRET. Adding one touches credentials, so it is the owner's call.
