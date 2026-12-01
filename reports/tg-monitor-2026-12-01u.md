# TG-MONITOR tick: 2026-12-01u (about 20:45 IST)

**Result:** **3 new deals LIVE** (#18189–#18191, all Amazon). The bulk push returned `201 count 3`, all created. IndexNow returned **HTTP 200 for 6 urls** (3 slugs plus 3 hubs). Prod spot-check: the Go24 bottle page returns 200.

## Pushed (3)

| # | Deal | ASIN | Price | MRP (off) | Source |
|---|---|---|---|---|---|
| 18189 | Go24 Pexpo stainless steel fridge water bottle, 1 L | `B0DRCVZ7H9` | ₹239 | ₹649 (63%) | SB Loots `amazn.lt/scFsWe7b`, no price in caption; pushed on PDP truth |
| 18190 | All-purpose floor & tile cleaner 500 ml, pack of 2 | `B0F9PQMJFN` | ₹99 | ₹220 (55%) | Dealzone `link.amazon/B0cnRvG0S` and CoolzTricks `amzn.to/4B58YAP` (same ASIN); channel ₹99, matches |
| 18191 | Morisons Baby Dreams soft baby wipes 80s, pack of 6 | `B0CGXPGNKF` | ₹287 | ₹940 (69%) | ONLINE SHOPPING DEALS `link.amazon/B07CmGXbJ`; channel ₹287, matches |

- **Verify:** every price read in the logged-in Playwright Amazon tab: `.a-price-whole` in `#corePriceDisplay`, `.basisPrice` MRP, `#availability` in stock, add to cart present, no clip coupon on any of the 3.
- **Affiliate:** `/dp/<ASIN>?tag=ashoksachdev-21` on all 3.
- **Dedup:** checked right before the push against `productId`, `affiliateUrl` containing the ASIN, and slug containing the lowercase ASIN: 0 hits.
- **Image:** `#landingImage` `data-old-hires` on `m.media-amazon.com`; dry run HEAD 200 for all 3.
- **Copy:** PDP title and bullet facts only. ₹ guard passed (script-enforced). Ids read back from the DB (the bulk response returns null ids).

## Rejected / skipped

| Candidate | Reason |
|---|---|
| Dealdost Lotus lotions | Loot / range post |
| Hidden Loot | Paytm RECH5 recharge |
| IndiaFreeStuff Tips Zepto loot | Selected pincodes |
| Rogerkart "loot fast" | Loot |
| INDIAN CHEAP DEALS RR geyser | Re-verified in 12-01t, unchanged |
| OMG LOOTDEALS | Credit card, not a product |
| Older ONLINE SHOPPING DEALS posts (Yardley, Royals, MILTON, WildHorn, Bewakoof, Milton Pro Cook, JLab, Solimo, YFL) | Handled in earlier ticks |
| RichDeals | Our own channel |

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile, then recent history in the active groups. Playwright was healthy, so the `t.me/s/` fallback was not needed.

`data/tg-multi-seen.json`: 6,332 → 6,335 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (3 new slugs): **HTTP 200, 6 urls** |
| Sitemap | ISR, at most 30 min stale. These deals are outside the top-100 index set, so noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,568 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18191 (this tick); cursor 18188. External cron picks up #18189–#18191 next runs | OK |
| Posts | 519, 0 coverless. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- IFS redirector dead in ingest 12-01j (3 of 3). The thumb-id fallback covers Amazon only; Flipkart cards are lost while it is down.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry. Watch.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
