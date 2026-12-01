# TG-MONITOR tick: 2026-12-01s (about 18:45 IST)

**Result:** **0 new deals** and **1 reprice** (#16463). IndexNow returned **HTTP 200 for 4 urls** (1 slug plus 3 hubs). Prod spot-check: the MILTON lunch box page returns 200.

## Repriced (1)

| # | Deal | Was | Now | Source |
|---|---|---|---|---|
| 16463 | MILTON Graze big lunch box, Blue (`B0DHCY8WP6`) | ₹541 / ₹690 (22%) | ₹282 / ₹805 (65% off) | CoolzTricks (05:45 PM) `amzn.to/4AZwvTN` and Dealzone (05:49 PM) `link.amazon/B0aRXDXNv`, same ASIN |

- PDP re-read in the Playwright Amazon tab, both with the posted `smid=A3UVJB0FRWYAMC` and without it (our affiliate URL has no smid): `.a-price-whole` 282, `.basisPrice` ₹805 in both. "Only 1 left in stock.", add to cart present, sold by Hamilton Housewares, no clip coupon, landing colour Blue.
- This supersedes the desidime 12-01j reprice to ₹541 / ₹690 about an hour earlier. The price dropped again and the MRP shown changed with the seller.
- Title, description and steps rewritten. The container details (2 round steel containers, 450 ml each, microwave safe, insulated bag) were checked against the PDP title and bullets before they were kept. ₹/% guard passed. A `PriceHistory` row was written. Slug and affiliate URL unchanged.
- Stock is thin at this price (1 left), and the copy says so. The next price-sync tick should re-check it.

## Skipped

| Candidate | Reason |
|---|---|
| CoolzTricks (06:32 PM) Envelope makhana 1 kg ₹695, `fkrt.co` | Grocery |
| SB Loots (06:30 PM) `fktr.in/Vsz8vsL` → Flipkart pid `EDSHSPWSGEAV64B8` | The same Envelope makhana 1 kg (ld+json ₹695, InStock). Grocery |
| Dealdost (06:36 PM) "Upto 90% Off On Watches", `fkrt.cc` | Range / loot post |
| Hidden Loot | Paytm RECH5 recharge |
| RichDeals | Our own channel |
| Other groups | Newest post already handled in earlier ticks |

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile, then the recent CoolzTricks history. Playwright was healthy, so the `t.me/s/` fallback was not needed.

`data/tg-multi-seen.json`: 6,325 → 6,327 entries (`B0DHCY8WP6`, `EDSHSPWSGEAV64B8`).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (1 repriced slug): **HTTP 200, 4 urls** |
| Sitemap | ISR, at most 30 min stale. This deal is outside the top-100 index set, so noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,543 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18166 / 18166, caught up | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- DesiDime `/new` returned 0 cards on the first fetch in 12-01j, recovered on retry. Watch, no action.
- The IFS redirector flaps after about 9 requests. The thumb-id fallback mapped 7 of 18 in ingest 12-01i.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
