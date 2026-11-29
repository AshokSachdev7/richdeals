# TELEGRAM-DEAL-MONITOR tick: 2026-11-29x (about 23:45 IST)

**Result:** **0 new deals.** 1 LIVE duplicate was **repriced**: #12862, Bosch 207L single-door fridge, ₹17,490 → ₹17,990. IndexNow returned **HTTP 200 for 4 URLs**.

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar. It was healthy, so no fallback was needed.
- **Shortlinks:** `link.amazon/B00Pkbfvw` and `amzn.to/48NsFBm` both resolved to `/dp/B0GMQPZ92Z`.
- **Dedup:** neither shortlink key was in the seen list. The DB has B0GMQPZ92Z as LIVE row #12862 (matched on the slug suffix), so the post was handled as a reprice check, not a new deal.

## Checked

The PDP was read with an in-tab fetch in the logged-in Playwright Amazon tab: price from `#corePriceDisplay .a-price-whole`, MRP from `.basisPrice`, stock from `#availability` plus `#add-to-cart-button`. No captcha.

| Post | Resolved | PDP | Action |
|---|---|---|---|
| Dealzone / CoolzTricks (Bosch 207L fridge "at 14,990*" + "Flat ₹3000 Off With ICICI / Axis CC") | B0GMQPZ92Z | ₹17,990 / ₹27,500, in stock | **Repriced** #12862 (DB held a stale ₹17,490). The channel's ₹14,990 is the post-card-offer figure (₹17,990 − ₹3,000) |
| SB Loots / Dealdost (Premium Anjeer 1 kg @589, 500 g links) | amazn.lt / amzn.to | Not read | Skipped, grocery (dry fruit) |
| Rogerkart (Nature Aahar dry fruit) | fkrt.co | Not read | Skipped, grocery |
| ONLINE SHOPPING DEALS (Treo lunch box) | | Not read | Already handled (#17924) |
| INDIAN CHEAP DEALS (RR geyser) | | Not read | Already handled (#17904) |
| RichDeals (Bosch 302L) | | Not read | Our own channel (#17934) |
| NonStopDeals | | Not read | Skipped, category post |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS | Swiggy, Instamart, credit card | Not read | Skipped, not a store product |

## Repriced (LIVE duplicate)

`prisma.update` set price, mrp, discountPct, title and description, plus a PriceHistory row so `priceValidUntil` stays fresh. The new copy is dated ("checked on Amazon.in on 29 November 2026"), notes that channel prices may already subtract a card offer, and passed the ₹ guard. The affiliate URL is unchanged (`?tag=ashoksachdev-21`).

| id | Slug | Was | Now |
|---|---|---|---|
| 12862 | `/bosch-207-l-3-star-direct-cool-single-door-refrigerator-cst20s23vi-fine-steel-b0gmqpz92z` | ₹17,490 (36%) | ₹17,990 / ₹27,500 (35%) |

- **Prod:** the slug returns 200.
- **Seen list:** `data/tg-multi-seen.json` now holds 6,077 entries (`48NsFBm`, `B00Pkbfvw`, `g3YTZ6b8`, `g6D6ou6C`, `4d5RvyS`, `B0GMQPZ92Z` added).

## Freshness

- **IndexNow:** `indexnow-ping.mjs` with the 1 slug. Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 4 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 23:45 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.19s, `/offers` 0.10s, `/blog` 0.47s, `/sitemap.xml` 0.08s, `/feed.xml` 0.10s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,315 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17934 (60 min old) / 17934 | OK, caught up |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 / SEO-less 0 | OK, rule met |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead again (0/103 in ingest 11-29l) | Carried |
