# TG-MONITOR tick — 2026-12-04g (~06:50 IST)

**Result:** Scanned all 13 groups (Playwright richDeals sidebar, one eval). Every newest post was already seen, multi-product, a category page, a promo, or a search post. **0 new, 0 repriced.** IndexNow **skipped (0 slugs)**.

## Funnel

| Stage | Count |
|---|---|
| Groups in `data/tg-groups.json` | 13 |
| Newest posts read (sidebar) | 11 visible |
| Shortlinks checked vs seen file | 4 (`B02tidnjr`, `B0gERU1zc`, `9sbG4A2`, `7tW76x`, all already seen) |
| Resolved single-product | 0 |
| Already in DB (pid) | 0 |
| Price-verified | 0 |
| Pushed | **0** |

## Rejected

None new. `7tW76x` (Myntra 24076060) was rejected at 04e for price drift and is in the seen file.

## Skipped

- ONLINE SHOPPING DEALS, INDIAN CHEAP DEALS, Rogerkart, CoolzTricks: newest post already seen.
- NonStopDeals: new post, Caprese handbags `fkrt.it/dyoEV7uuuN` ("Surf All Pages"), which is a category page. Already in the seen file (count stays 6,393).
- SB Loots: notification-settings promo.
- Dealzone: Myntra GAP (multi-product, 4 links).
- Dealdost: Mi TV Flipkart (multi-product).
- Hidden Loot: 4× fkrt.co (multi-product).
- IFS Tips: Zepto search.
- OMG: credit card promo.
- Deal Dibba, Loot Deals 24x7: not in visible rows.

## CEO audit (~06:49 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,741 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18363, ~100 min old | OK (IFS ingest 06:53 next) |
| Posts | 525, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30..12-04 = 2 each (#648–#657) | OK |
| Crons | 9/9 (CronList matches roster) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins and write PriceHistory rows: 4 pins cross 7 days on 12-05, 82 on 12-06.**
- IFS redirector is dead; the thumb-id fallback only covers Amazon.
- Only ~6 of 13 Telegram groups are active.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`.
- #2012 has a broken Flipkart URL (un-pinned, noindex).
- Prod has no REVALIDATE_SECRET. This is a credentials change, so it is the owner's call.
