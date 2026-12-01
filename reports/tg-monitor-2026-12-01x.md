# TG-MONITOR tick: 2026-12-01x (about 23:50 IST)

**Result:** **0 new deals** and **2 reprices** (#2786, #352). One repost was unchanged (#7671). There was no bulk push. IndexNow returned **HTTP 200 for 5 urls** (2 repriced slugs, plus 3 hubs). Prod spot-check: the Prestige mixer grinder page returns 200.

## Pushed (0)

No new single-product deal passed the filters this tick.

## Repriced (2)

| # | Deal | Source | Was | Now |
|---|---|---|---|---|
| 2786 | Prestige Apex Blendo 500 W mixer grinder, 4 jars (`B0FDKCMH97`) | SB Loots 23:21 `amazn.lt/T54QXyrN` | ₹2,302 / ₹4,420 (48%), stale 2% coupon note | ₹2,699 / ₹4,420 (39% off); coupon note cleared |
| 352 | Everyuth Naturals Aloe Vera & Cucumber Gel 150 g, pack of 3 (`B0CCJC1YNL`) | Dealzone 23:41 `link.amazon/B0iUqWEQB` | ₹187 / no MRP | ₹202 / ₹450 (55% off) |

- **Verify:** both were read in the logged-in Playwright Amazon tab: `.a-price-whole` in `#corePriceDisplay`, `.basisPrice` MRP, `#availability`, add to cart present.
- **Copy:** both were rewritten in full from PDP facts. #2786 dropped its unverified coupon line. #352 replaced a one-line legacy blurb. ₹/% guard passed (script-enforced).
- `PriceHistory` row written for each. Slugs and affiliate URLs unchanged.

## Repost re-verified (no change)

| # | Deal | PDP / DB |
|---|---|---|
| 7671 | Dabur Almond hair oil 580 ml (`B0B2918K5R`, SB Loots 22:38 `amazn.lt/tVzuys0C`) | ₹259 / ₹460, already correct (repriced in 12-01w, re-verified in ingest 12-01l) |

## Rejected / skipped

| Candidate | Reason |
|---|---|
| U.S. POLO ASSN. women's Brevan flat sandals (`B0GSZYPF15`, CoolzTricks `amzn.to/4zQ8Fcd`) | ₹2,599 / ₹3,999 is only 35% off, and the PDP shows "Only 1 left" in the checked size. Too thin to publish |
| SB Loots Styli (Myntra) "Upto 79% OFF" | Range post |
| SB Loots microfiber hand towel `fktr.in/5IoIxSF` | Resolves to a Flipkart `search?q=` page, not a product |
| SB Loots Lotus "Upto 72%" | Range post |
| Dealdost Lotus, Rogerkart | Loot |
| Hidden Loot | Paytm recharge |
| IndiaFreeStuff Tips | Zepto |
| INDIAN CHEAP DEALS RR geyser | Unchanged |
| OMG LOOTDEALS | Credit card, not a product |
| ONLINE SHOPPING DEALS Morisons | Already #18191 |
| NonStopDeals, Loot Deals 24x7, Deal Dibba | Inactive |
| RichDeals | Our own channel |

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile, then recent history in the active groups. Playwright was healthy, so the `t.me/s/` fallback was not needed. Shortlinks were resolved with curl (Chrome UA) before dedup.

`data/tg-multi-seen.json`: 6,351 → 6,353 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (2 slugs): **HTTP 200, 5 urls** |
| Sitemap | ISR, at most 30 min stale. Neither deal is in the top-100 index set, so both stay noindex and out of the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,602 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18225 (0.76 h old); cursor 18225, caught up | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector was dead in 12-01k and 12-01l. The thumb-id fallback finds Amazon products only, so Flipkart cards are lost.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
