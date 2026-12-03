# TG-MONITOR tick — 2026-12-04e (~04:45 IST)

**Result:** Scanned all 13 groups (Playwright richDeals sidebar, one eval). Found 1 unseen single-product link, which failed the price check. **0 new, 0 repriced.** IndexNow **skipped (0 slugs)**.

## Funnel

| Stage | Count |
|---|---|
| Groups in `data/tg-groups.json` | 13 |
| Newest posts read (sidebar) | 11 visible |
| Shortlinks checked vs seen file | 4 (`B02tidnjr`, `B0gERU1zc`, `9sbG4A2` already seen; `7tW76x` unseen) |
| Resolved single-product | 1 (Myntra 24076060) |
| Already in DB (pid) | 0 |
| Price-verified | 0 |
| Pushed | **0** |

## Rejected

| Source | Product | pid | Claim ₹ | PDP ₹ (ld+json) | Reason |
|---|---|---|---|---|---|
| CoolzTricks `myntr.in/7tW76x` | Van Heusen Floral Printed Lapel Collar Night suit | Myntra 24076060 | 376 | 2,509 (`discounted` = `mrp` = 2509) | Price drift ₹2,133. The listed price is full MRP; the ₹376 claim does not show on the PDP. |

The earlier ticks (12-04c and 12-04d) labelled this post "category". It is actually a single product. The real reason to skip it is the price drift. `7tW76x` is now in the seen file (6,393 entries), so it won't be re-checked.

## Skipped

- ONLINE SHOPPING DEALS (Lacoste watch), INDIAN CHEAP DEALS (RR geyser), Rogerkart (Just Herbs): newest post already seen.
- SB Loots: notification-settings promo.
- Dealzone: Myntra GAP (multi-product).
- Dealdost: Mi TV Flipkart (multi-product).
- Hidden Loot: 4× fkrt.co (multi-product).
- IFS Tips: Zepto search.
- OMG: credit card promo.
- NonStopDeals: stale.
- Deal Dibba, Loot Deals 24x7: not in visible rows.

## CEO audit (~04:45 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,728 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18351, ~116 min old | OK (IFS ingest 04:53 next) |
| Posts | 524, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30..12-03 = 2 each; 12-04 = 1 (#656) | OK (#2 due CONTENT-SEO 06:39) |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins and write PriceHistory rows: 4 pins cross 7 days on 12-05, 82 on 12-06.**
- IFS 12-04b ingest tick was abandoned before PDP verify (27 Amazon candidates). The next ingest tick (04:53) re-sweeps them.
- IFS redirector is dead; the thumb-id fallback only covers Amazon.
- Only ~6 of 13 Telegram groups are active.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`.
- #2012 has a broken Flipkart URL (un-pinned, noindex).
- Prod has no REVALIDATE_SECRET. This is a credentials change, so it is the owner's call.
