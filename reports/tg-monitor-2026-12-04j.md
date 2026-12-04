# TG-MONITOR tick — 2026-12-04j (~09:51 IST)

**Result:** I read all 13 groups from the Playwright richDeals sidebar in one eval. Under the ALL STORES rule, 1 new Myntra deal was pushed LIVE as **#18364** (Head & Shoulders Cool Menthol 1L, ₹381). 1 duplicate was repriced: **#2286**, DiSano Creamy, ₹219 → ₹225, with a PriceHistory row written. 1 deal was rejected for price drift and 1 duplicate was out of stock and left unchanged. IndexNow returned **HTTP 200 for 5 URLs**.

## Funnel

| Stage | Count |
|---|---|
| Groups in `data/tg-groups.json` | 13 |
| Shortlinks checked vs seen file | 7 new codes |
| Resolved to a single product | 4 (3 Amazon, 1 Myntra) |
| Already in the DB (pid) | 2 (#2286, #2287) |
| Price-verified PASS | 1 new (Myntra 13277570) + 1 dup repriced |
| Rejected | 1 (Ayumcure, price drift) |
| Pushed | **1 new** (bulk 201, count 1, `created:true`) + 1 repriced |

## Pushed

| Deal | Store | pid | ₹ / MRP | Verify | Affiliate |
|---|---|---|---|---|---|
| #18364 Head & Shoulders Cool Menthol Anti-Dandruff Shampoo 1L | Myntra | 13277570 | 381 / 1,590 (-76%) | `__myx` pdpData: discounted 381, 750-1000ML size `availableCount` 4, `outOfStock:false` | InRDeals |

## Dup re-verify

| Deal | pid | DB ₹ | PDP ₹ | Action |
|---|---|---|---|---|
| #2286 DiSano Classic Peanut Butter Creamy 924g | B0BFDHCLR6 | 219 | 225 | **Repriced** to 225 / MRP 265 / 15%. Title ₹ and % fixed, PriceHistory row added. |
| #2287 DiSano Classic Peanut Butter Crunchy | B0BFDJNDBT | 200 | n/a | `#centerCol` says "Temporarily out of stock". Left unchanged. |

## Rejected

- Ayumcure, B0GRZYJJNB: the post says ₹599 but the PDP shows ₹834 (₹792.30 with the coupon, ₹750.60 with Subscribe & Save). Price drift.

## Skipped

- CoolzTricks (Bear House), Dealdost (Mi TV), Hidden Loot (4× fkrt.co): multi-product.
- INDIAN CHEAP DEALS (RR geyser), Rogerkart, NonStopDeals (Caprese): newest post already seen.
- IFS Tips: a Zepto search link.
- OMG: a credit-card promo.
- Deal Dibba, Loot Deals 24x7: not in the visible rows.

Seen file: 7 codes and 4 pids appended, 6,404 entries now.

## CEO audit (~09:51 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,742 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18364, 1 min old | OK. This clears the ~4h WATCH. |
| Posts | 525, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30 to 12-04 = 2 each (#648–#657) | OK |
| Crons | 9/9 (CronList matches the roster) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **IFS returns a Cloudflare 403 to curl (since ~08:55 IST).** Stage 1 of `ingest-ifs-proper.mjs` cannot fetch the listing. Until it is ported, the listing has to be swept through the Playwright tab.
- **Reprice the top-100 pins and write PriceHistory rows: 4 pins pass 7 days on 12-05, 82 on 12-06.**
- The IFS redirector is dead. The thumb-id fallback only works for Amazon.
- Only about 6 of the 13 Telegram groups are active.
- `affiliate()` nulls DesiDime Flipkart `/a/p/b?pid=` URLs.
- #2012 has a broken Flipkart URL (it is un-pinned and noindex).
- Prod has no REVALIDATE_SECRET. Adding one touches credentials, so it is the owner's call.
