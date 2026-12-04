# TG-MONITOR tick — 2026-12-04m (~12:45 IST)

**Result:** I read all 13 groups from the Playwright richDeals sidebar in one eval. 5 new shortlinks turned up. 2 resolved to a single Amazon product. **0 new deals pushed and 1 repriced:** #12628 boAt FlexiCharge 401 went from ₹349 to ₹299, and a PriceHistory row was written. 1 deal was rejected for price drift. **IndexNow returned HTTP 200 for 4 URLs** (1 slug plus 3 hub URLs).

## Funnel

| Stage | Count |
|---|---|
| Groups in `data/tg-groups.json` | 13 |
| New shortlinks vs seen file | 5 (`amzn.to/4tGEEdx`, `link.amazon/B07mMZzbQ`, `ajiio.in/ejkvWT4`, `myntr.it/M897WzY`, `fkrt.cc/zxp5wGe`) |
| Resolved to a single product | 2 (both Amazon) |
| Already in the DB (pid) | 1 (#12628) |
| Price-verified PASS | 0 new, 1 dup repriced |
| Rejected | 1 (B0FQJHL8DS, price drift) |
| Pushed | **0 new, 1 repriced** |

## Pushed

No new deals.

## Dup re-verify

| Deal | pid | DB ₹ | PDP ₹ | Action |
|---|---|---|---|---|
| #12628 boAt FlexiCharge 401 4-in-1 60W cable, Carbon Black | B0GZWD7LF9 | 349 (MRP 1,999, -83%) | 299 (MRP 1,999), "In stock", add-to-cart present, no clip coupon | **Repriced** to 299 / 1,999 / -85%. The title ₹ was updated to match. PriceHistory #19115 written. IndexNow 200. Source: CoolzTricks `amzn.to/4tGEEdx` (post @299). |

## Rejected

- Nike Womens Run Defy running shoes, B0FQJHL8DS (ONLINE SHOPPING DEALS, `link.amazon/B07mMZzbQ`): the post says ₹1,997 but `#corePriceDisplay .a-price-whole` shows ₹2,796 (MRP ₹3,995, variant 6 UK Black/Anthracite, in stock, add-to-cart present). Price drift.

## Skipped

- SB Loots (`ajiio.in/ejkvWT4`): an Ajio Berrylicious brand-sale page, not a product.
- Dealzone (`myntr.it/M897WzY`): a Myntra Puma category post.
- Dealdost (`fkrt.cc/zxp5wGe`): a watches loot post.
- Hidden Loot: 4× fkrt.co, multi-product.
- Rogerkart, INDIAN CHEAP DEALS, NonStopDeals: newest post already seen.
- IFS Tips: a Zepto search link.
- OMG: a credit-card promo.
- Deal Dibba, Loot Deals 24x7: not in the visible rows.

Seen file: 7 entries appended, 6,422 entries now.

## CEO audit (~12:45 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,752 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18374, 13 min old | OK |
| Posts | 525, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30 to 12-04 = 2 each | OK |
| Crons | 9/9 (CronList matches the roster; IFS next 12:53) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins and write PriceHistory rows: 4 pins pass 7 days on 12-05, 82 on 12-06.**
- The IFS 10:53 tick did not ship. The 12:53 IFS cron covers it.
- The IFS redirector is dead. The thumb-id fallback only works for Amazon.
- Only about 6 of the 13 Telegram groups are active.
- `affiliate()` nulls DesiDime Flipkart `/a/p/b?pid=` URLs.
- #2012 has a broken Flipkart URL (it is un-pinned and noindex).
- Prod has no REVALIDATE_SECRET. Adding one touches credentials, so it is the owner's call.
