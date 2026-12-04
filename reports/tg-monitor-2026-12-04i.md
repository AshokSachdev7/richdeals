# TG-MONITOR tick — 2026-12-04i (~08:46 IST)

**Result:** Scanned all 13 groups (Playwright richDeals sidebar, one eval). There was 1 new single-product Amazon post: Solimo borosilicate containers, which resolved to B0CXF4WG2V. It is already LIVE as #18320, and the PDP price of ₹559 matches the DB price, so nothing was repriced. **0 new, 0 repriced.** IndexNow was **skipped (0 slugs)**.

## Funnel

| Stage | Count |
|---|---|
| Groups in `data/tg-groups.json` | 13 |
| Newest posts read (sidebar) | 11 visible |
| Shortlinks checked vs seen file | 7 (2 new: `B0b1D2bah`, `zMdD5bZ`) |
| Resolved single-product | 1 (`link.amazon/B0b1D2bah` → B0CXF4WG2V) |
| Already in DB (pid) | 1 (#18320 LIVE) |
| Price-verified | 1 (PDP ₹559, MRP ₹1,799, -69%, In stock, add-to-cart present, no coupon) |
| Pushed | **0** |

## Dup re-verify

| Deal | pid | DB ₹ | PDP ₹ | Action |
|---|---|---|---|---|
| #18320 Solimo borosilicate container 420ml ×3 | B0CXF4WG2V | 559 | 559 | None, price unchanged |

## Rejected

- CoolzTricks: TVS Racing Phantom helmet @₹1,739, `fkrt.cc/zMdD5bZ`. The post price needs a coupon plus an HDFC credit card, so it is a bank-card price, not a deal price.

## Skipped

- INDIAN CHEAP DEALS (RR geyser), Rogerkart (Just Herbs), NonStopDeals (Caprese category page): newest post already seen.
- SB Loots: notification-settings promo.
- Dealzone: Myntra GAP (multi-product).
- Dealdost: Mi TV (multi-product).
- Hidden Loot: 4× fkrt.co (multi-product).
- IFS Tips: Zepto search.
- OMG: credit-card promo.
- Deal Dibba, Loot Deals 24x7: not in visible rows.

Seen file: `B0b1D2bah`, `B0CXF4WG2V`, `zMdD5bZ` appended (6,395 entries).

## CEO audit (~08:46 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,741 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18363, ~217 min old | OK. Overnight lull. IFS runs next at 08:53. |
| Posts | 525, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30 to 12-04 = 2 each (#648–#657) | OK |
| Crons | 9/9 (CronList matches roster) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins and write PriceHistory rows: 4 pins pass 7 days on 12-05, 82 on 12-06.**
- The IFS redirector is dead. The thumb-id fallback only works for Amazon.
- Only about 6 of the 13 Telegram groups are active.
- `affiliate()` nulls DesiDime Flipkart `/a/p/b?pid=` URLs.
- #2012 has a broken Flipkart URL (it is un-pinned and noindex).
- Prod has no REVALIDATE_SECRET. Adding one touches credentials, so it is the owner's call.
