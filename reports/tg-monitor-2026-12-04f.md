# TG-MONITOR tick — 2026-12-04f (~05:45 IST)

**Result:** 13 groups scanned (Playwright richDeals sidebar, one eval) → **0 unseen single-product links → 0 new, 0 repriced**. IndexNow **skipped (0 slugs)**.

## Funnel

| Stage | Count |
|---|---|
| Groups in `data/tg-groups.json` | 13 |
| Newest posts read (sidebar) | 11 visible, unchanged since 12-04e |
| Single-product shortlinks vs seen file | 4, all already seen (`B02tidnjr`, `B0gERU1zc`, `9sbG4A2`, `7tW76x`) |
| Pushed | **0** |

## Skipped

- ONLINE SHOPPING DEALS (Lacoste watch), INDIAN CHEAP DEALS (RR geyser), Rogerkart (Just Herbs), CoolzTricks (Van Heusen, rejected 12-04e on price drift): newest post already seen.
- SB Loots: notification-settings promo (last post 02:32, deep history covered 12-04d).
- Dealzone: Myntra GAP (multi-product). Dealdost: Mi TV Flipkart (multi). Hidden Loot: 4× fkrt.co (multi).
- IFS Tips: Zepto search. OMG: credit card promo. NonStopDeals: stale (Oct 5).
- RichDeals row = our own broadcast channel (Kinsco), not a source.

Seen file unchanged (6,393 entries).

## CEO audit (~05:45 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,741 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18363, ~36 min old | OK |
| Posts | 524, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30..12-03 = 2 each; 12-04 = 1 (#656) | OK (#2 due CONTENT-SEO 06:39) |
| Crons | CronList 9/9 vs roster | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins with PriceHistory rows: 4 cross 7d on 12-05, 82 on 12-06.**
- IFS redirector dead; thumb-id fallback Amazon-only.
- ~6 of 13 Telegram groups active.
- DesiDime Flipkart `/a/p/b?pid=` URLs nulled by `affiliate()`.
- #2012 broken Flipkart URL (un-pinned, noindex).
- Prod no REVALIDATE_SECRET — credentials, owner's call.
