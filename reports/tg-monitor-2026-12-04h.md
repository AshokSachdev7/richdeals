# TG-MONITOR tick — 2026-12-04h (~07:44 IST)

**Result:** Scanned all 13 groups (Playwright richDeals sidebar, one eval). The sidebar is unchanged since 04g: every newest post was already seen, multi-product, a category page, a promo, or a search post. **0 new, 0 repriced.** IndexNow **skipped (0 slugs)**.

## Funnel

| Stage | Count |
|---|---|
| Groups in `data/tg-groups.json` | 13 |
| Newest posts read (sidebar) | 11 visible |
| Shortlinks checked vs seen file | 5 (`B02tidnjr`, `B0gERU1zc`, `9sbG4A2`, `7tW76x`, `dyoEV7uuuN`, all already seen) |
| Resolved single-product | 0 |
| Already in DB (pid) | 0 |
| Price-verified | 0 |
| Pushed | **0** |

## Rejected

None new. `7tW76x` (Myntra) was rejected at 04e for price drift and is in the seen file.

## Skipped

- ONLINE SHOPPING DEALS (Lacoste watch ₹3,400), INDIAN CHEAP DEALS (RR geyser ₹5,749), Rogerkart (Just Herbs ₹133), CoolzTricks (Myntra): newest post already seen.
- NonStopDeals: Caprese handbags `fkrt.it/dyoEV7uuuN`, a category page, already seen.
- SB Loots: notification-settings promo.
- Dealzone: Myntra GAP (multi-product, 4 links).
- Dealdost: Mi TV Flipkart `fkrt.cc` (multi-product).
- Hidden Loot: 4× fkrt.co (multi-product).
- IFS Tips: Zepto search.
- OMG: credit card promo.
- Deal Dibba, Loot Deals 24x7: not in visible rows.

## CEO audit (~07:44 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,741 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18363, ~156 min old | OK (overnight lull; desidime 08:26, IFS 08:53 next) |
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
