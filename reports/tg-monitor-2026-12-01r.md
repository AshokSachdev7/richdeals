# TG-MONITOR tick: 2026-12-01r (about 17:50 IST)

**Result:** **1 new deal LIVE** (#18165, Amazon) and **1 reprice** (#12896). The bulk push returned `201 count 1`, created. IndexNow returned **HTTP 200 for 5 urls** (2 slugs plus 3 hubs). Prod spot-check: the Zebronics page returns 200.

## Pushed (1)

| # | Deal | Price | MRP | Verify |
|---|---|---|---|---|
| 18165 | Zebronics Wavlet 200 wireless lavalier mic, Midnight Black (`B0HK14SDKR`) | ₹2,699 | ₹6,999 (61% off) | Playwright Amazon tab: `.a-price-whole` in `#corePriceDisplay` 2,699, `.basisPrice` ₹6,999, in stock, add to cart present, no clip coupon |

- **Source:** SB Loots (05:43 PM), `amazn.lt/sXfnEpZX` → `/dp/B0HK14SDKR` (source tag `bhavesh015-21` stripped).
- **Affiliate:** `/dp/B0HK14SDKR?tag=ashoksachdev-21`.
- **Dedup:** not in `tg-multi-seen.json`; no DB match by `productId`, `affiliateUrl` or slug.
- **Image:** `#landingImage` `data-old-hires` on `m.media-amazon.com` (landing colour Midnight Black matches), dry run HEAD 200.
- **₹ guard:** every ₹ equals price or MRP (script-enforced). Id #18165 read back from the DB (the bulk response returns null ids).

## Repriced (1)

| # | Deal | Was | Now | Source |
|---|---|---|---|---|
| 12896 | Gear Elevate faux-leather 20L backpack, Pink (`B0CHYMQN9Y`) | ₹995 / ₹3,999 (75%) | ₹789 / ₹3,999 (80% off) | CoolzTricks (05:19 PM), `amzn.to/3VZhnqI` |

- PDP re-read: `.a-price-whole` 789, `.basisPrice` ₹3,999, add to cart present, no clip coupon, landing colour Pink (matches the listed variant).
- Title, description and check date rewritten; the stale "4.2 stars across 717 ratings" claim was dropped (not re-verified). ₹/% guard passed. A `PriceHistory` row was written. Slug and affiliate URL unchanged.

## Repost re-verified (no change)

| # | Deal | PDP | DB |
|---|---|---|---|
| 18129 | Symbol blazer jacket for men, Wine (`B0CBKLS9F5`, `amzn.to/4tx33Ci`) | ₹1,199 / ₹3,999, in stock | ₹1,199 / ₹3,999, already correct |

## Skipped

| Candidate | Reason |
|---|---|
| CoolzTricks GO DESi jaggery coconut laddoo (`B0CMQ8C4K4`, ₹134) | Grocery / perishable sweets; landing variant is 300 g while the post says 200 g |
| Dealzone (05:27 PM), CoolzTricks (05:22 PM) Solimo | "Upto 84%" range post |
| CoolzTricks (05:31 PM), Hidden Loot (05:31 PM) | Paytm recharge / RECH5 cashback |
| RichDeals | Our own channel |
| Other groups | Newest post already handled in earlier ticks |

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile, then the recent CoolzTricks history. Playwright was healthy, so the `t.me/s/` fallback was not needed.

`data/tg-multi-seen.json`: 6,322 → 6,325 entries (`B0HK14SDKR`, `B0CHYMQN9Y`, `B0CMQ8C4K4`).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (2 slugs: 1 new + 1 repriced): **HTTP 200, 5 urls** |
| Sitemap | ISR, at most 30 min stale. These deals are outside the top-100 index set, so noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,542 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18165 (this tick); cursor 18164. External cron picks up #18165 next run | OK |
| Posts | 519, 0 coverless. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector flaps after about 9 requests. The thumb-id fallback mapped 7 of 18 in ingest 12-01i.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- DesiDime `/new` recovered at 12-01i. Watch, no action.
