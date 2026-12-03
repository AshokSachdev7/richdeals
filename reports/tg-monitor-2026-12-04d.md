# TG-MONITOR tick — 2026-12-04d (~03:44 IST)

**Result:** 13 groups scanned (Playwright richDeals sidebar, one eval) + SB Loots deep history → **0 unseen single-product links → 0 new, 0 repriced**. IndexNow **skipped (0 slugs)**.

## Funnel

| Stage | Count |
|---|---|
| Groups in `data/tg-groups.json` | 13 |
| Newest posts read (sidebar) | 11 visible, 0 new single-product |
| SB Loots deep history (last 15 msgs) | 2 single-product links, both already seen (`56mF853Z`, `TparO7z` → handled 12-04c) |
| Pushed | **0** |

## Skipped

- SB Loots — 13 Myntra/Ajio multi-product loots (Mufti, HRX luggage, Levis, Aeropostale, NETPLAY, GAS, puffer jackets, Nike 3-pack…); newest post = notification-settings promo.
- Rogerkart, ONLINE SHOPPING DEALS, INDIAN CHEAP DEALS — newest already seen.
- Dealzone — Myntra GAP (multi).
- CoolzTricks — Myntra Van Heusen (category).
- Dealdost — Mi TV Flipkart (multi).
- Hidden Loot — 4× fkrt.co (multi).
- IFS Tips — Zepto search.
- OMG — credit card promo.
- NonStopDeals — stale (Oct 5).
- Deal Dibba, Loot Deals 24x7 — not in visible rows.

Seen file unchanged (6,392 entries).

## CEO audit (~03:44 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,728 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18351, ~55 min old | OK (IFS ingest 04:53 next) |
| Posts | 524, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30..12-03 = 2 each; 12-04 = 1 (#656) | OK (#2 due CONTENT-SEO 06:39) |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins with PriceHistory rows: 4 cross 7d on 12-05, 82 on 12-06.**
- IFS 12-04b ingest tick abandoned before PDP verify (27 Amazon candidates). The next ingest tick (04:53) re-sweeps them.
- IFS redirector dead; thumb-id fallback Amazon-only.
- ~6 of 13 Telegram groups active.
- DesiDime Flipkart `/a/p/b?pid=` URLs nulled by `affiliate()`.
- #2012 broken Flipkart URL (un-pinned, noindex).
- Prod no REVALIDATE_SECRET — credentials, owner's call.
