# TG-MONITOR tick — 2026-12-04k (~10:48 IST)

**Result:** I read all 13 groups from the Playwright richDeals sidebar in one eval. Under the ALL STORES rule, 2 new deals were pushed LIVE as **#18368** (Myntra, LA VERNE 500 GSM double-bed blanket, ₹899) and **#18369** (Amazon, AYUORGANIX Anjeer 500g, ₹299). 1 duplicate was repriced: **#13359**, Aghnai Anjeer 1kg, ₹599 → ₹589, with a PriceHistory row written. Nothing was rejected. IndexNow returned **HTTP 200 for 6 URLs**.

## Funnel

| Stage | Count |
|---|---|
| Groups in `data/tg-groups.json` | 13 |
| New shortlinks vs seen file | 4 (`myntr.it/VmQVuDt`, `amzn.to/3VyiUUm`, `amzn.to/4tW3ztT`, `myntr.in/DGBcj0`) |
| Resolved to a single product | 3 (1 Myntra, 2 Amazon) |
| Already in the DB (pid) | 1 (#13359) |
| Price-verified PASS | 2 new + 1 dup repriced |
| Rejected | 0 |
| Pushed | **2 new** (bulk 201, count 2, both `created:true`) + 1 repriced |

## Pushed

| Deal | Store | pid | ₹ / MRP | Verify | Affiliate |
|---|---|---|---|---|---|
| #18368 LA VERNE Heavy Winter 500 GSM Double Bed Blanket, Brown & White | Myntra | 30550323 | 899 / 5,999 (-85%) | `__myx` pdpData: Double King size `availableCount` 15, `outOfStock:false` | InRDeals |
| #18369 AYUORGANIX Premium Anjeer Dried Figs 500g | Amazon | B0HDFZWQY1 | 299 / 599 (-50%) | `#corePriceDisplay .a-price-whole` 299, in stock, add-to-cart present. An optional 2% coupon is offered; the listed price is the pre-coupon price. | `?tag=ashoksachdev-21` |

Sources: Dealzone (`myntr.it/VmQVuDt`) and Dealdost (`amzn.to/3VyiUUm`). Both rows were read back from the DB as LIVE with the price and MRP that were pushed. Each title's ₹ matches its numeric price. MRP was read from `.basisPrice .a-offscreen`, not the per-100g unit rate.

## Dup re-verify

| Deal | pid | DB ₹ | PDP ₹ | Action |
|---|---|---|---|---|
| #13359 Aghnai Anjeer 1kg (500g×2) | B0HDG8NGZG | 599 | 589 | **Repriced** to 589 / MRP 1,299 / 55%. Title ₹ and % fixed, PriceHistory row id 19109 added. Source: Dealdost `amzn.to/4tW3ztT`. |

## Rejected

None.

## Skipped

- CoolzTricks (`myntr.in/DGBcj0`): a Myntra category search, not a product. Marked seen.
- SB Loots: multi-product.
- Rogerkart, INDIAN CHEAP DEALS, NonStopDeals, ONLINE SHOPPING DEALS, Hidden Loot: newest post already seen.
- IFS Tips: a Zepto search link.
- OMG: a credit-card promo.
- Deal Dibba, Loot Deals 24x7: not in the visible rows.

Seen file: 5 entries appended (2 keys were already present), 6,409 entries now.

## CEO audit (~10:48 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,747 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18369, 1 min old | OK |
| Posts | 525, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30 to 12-04 = 2 each | OK |
| Crons | 9/9 (CronList matches the roster) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **IFS returns a Cloudflare 403 to curl (since ~08:55 IST).** Stage 1 of `ingest-ifs-proper.mjs` cannot fetch the listing. Until it is ported, the listing has to be swept through the Playwright tab. The next IFS tick is at 10:53.
- **Reprice the top-100 pins and write PriceHistory rows: 4 pins pass 7 days on 12-05, 82 on 12-06.**
- The IFS redirector is dead. The thumb-id fallback only works for Amazon.
- Only about 6 of the 13 Telegram groups are active.
- `affiliate()` nulls DesiDime Flipkart `/a/p/b?pid=` URLs.
- #2012 has a broken Flipkart URL (it is un-pinned and noindex).
- Prod has no REVALIDATE_SECRET. Adding one touches credentials, so it is the owner's call.
