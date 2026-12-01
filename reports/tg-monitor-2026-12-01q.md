# TG-MONITOR tick: 2026-12-01q (about 16:50 IST)

**Result:** **1 new deal LIVE** (#18153, Flipkart) and **4 reprices** (#5261, #14117, #17867, #11587). The bulk push returned `201 count 1`, created. IndexNow returned **HTTP 200 for 8 urls** (5 slugs plus 3 hubs). Prod spot-check: the Noise and Havells Ambrose pages return 200.

## Pushed (1)

| # | Deal | Price | MRP | Verify |
|---|---|---|---|---|
| 18153 | Noise Buds E1 V2.0 TWS earbuds, Dune Beige (Flipkart `ACCHHNHBR2JQQXAG`) | ₹799 | ₹3,499 (77% off) | Playwright Flipkart tab: ld+json `offers.price` 799 + `"finalPrice":799,"mrp":3499`, InStock, no Sold Out widget |

- **Source:** SB Loots (04:40 PM), `fktr.in/bMloK7B` → `trackingv3.linkredirect` `dl=` → `flipkart.com/flipkart/p/itm1a6c303e58400?pid=ACCHHNHBR2JQQXAG`.
- **Affiliate:** `/p/itm1a6c303e58400?pid=ACCHHNHBR2JQQXAG&affid=djhackraj` (source tracking dropped).
- **Dedup:** no DB match on pid, itm id, or "Buds E1".
- **Image:** Flipkart CDN `rukmini1.flixcart.com`, dry run HEAD 200.
- **₹ guard:** every ₹ equals price or MRP (script-enforced). Id #18153 read back from the DB (the bulk response returns null ids).

## Repriced (4)

All were reposts of LIVE deals, so each PDP was re-read (Playwright Amazon tab, `.a-price-whole` in `#corePriceDisplay`, `.basisPrice`, `#availability`, add to cart present, no clip coupon).

| # | Deal | Was | Now | Source |
|---|---|---|---|---|
| 5261 | Havells 1200mm Ambrose BLDC fan (`B0CSMXN5T2`) | ₹3,690, MRP null | ₹2,490 / ₹6,190 (60% off) | `amzn.to/4zQDDAQ`, `amzn.to/3VZ36KE` |
| 14117 | Havells Ambrose DX BLDC fan (`B0GK66BNN2`) | ₹2,689 / ₹6,510 (59%) | ₹2,490 / ₹5,090 (51% off) | `amzn.to/4B4Isrx`, `amzn.to/4lknEHJ`. Stale "clip-on coupon" sentence removed |
| 17867 | Sugar Free Gold, 100 sachets × 2 (`B08BD7BZBG`) | ₹132 (56%) | ₹149 / ₹298 (50% off). Price went **up** | `amzn.to/3VSR4CB`. MRP read as ₹0.75 from `.a-text-price` (per-unit); `#centerCol` "M.R.P.: ₹298" used |
| 11587 | Tata Coffee Gold 50 g jar (`B09P8VB1QC`) | ₹225 / ₹425 (47%) | ₹200 / ₹400 (50% off) | `amzn.to/4Abn7fU` |

- Every ₹, %, MRP and check date in title/description/steps rewritten; ₹ guard passed on all 4. A `PriceHistory` row was written for each, so `priceValidUntil` stays fresh. Slugs and affiliate URLs unchanged.
- #2882 Havells Ambrose (`B0BHJCC4S5`, `amzn.to/3VTduUe`, `amzn.to/4jmeN7j`): already ₹2,490 from tick 12-01p, no change.

## Skipped

| Candidate | Reason |
|---|---|
| CoolzTricks "Loot 1" (`amzn.to/4CxhxWL`) | Loot post |

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile. Playwright was healthy, so the `t.me/s/` fallback was not needed.

`data/tg-multi-seen.json`: 6,320 → 6,322 entries (`B0GK66BNN2`, `ACCHHNHBR2JQQXAG`).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (5 slugs: 1 new + 4 repriced): **HTTP 200, 8 urls** |
| Sitemap | ISR, at most 30 min stale. These deals are outside the top-100 index set, so noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,530 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18153 (this tick); cursor 18152 (desidime batch broadcast). External cron picks up #18153 next run | OK |
| Posts | 519, 0 coverless. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback recovered 24 of 35 ids in ingest 12-01h.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
