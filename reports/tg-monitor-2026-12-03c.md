# TELEGRAM-DEAL-MONITOR tick: 2026-12-03c (about 05:25 IST)

**Result:** **0 new deals, 0 candidates.** Two new posts appeared overnight and both were loots (a multi-brand women's clothing sale and a Caprese category sale), so both were skipped. Nothing was pushed or repriced, so no IndexNow ping was sent.

## Sidebar read

Playwright profile richDeals, `web.telegram.org/a/`, one `browser_evaluate` over `.chat-list .ListItem.Chat`. Groups from `data/tg-groups.json` (13).

| Group | Latest message | Outcome |
|---|---|---|
| RichDeals | Snitch Notes That Linger ₹300 (#18286) | Our own channel, skip |
| SB Loots | Settings post | No deal |
| Dealzone | NEW "Upto 92% Off On Women's Clothings" (Tokyo Talkies / Sassafras / Kotty), 3× `amzn.to` | Multi-brand loot, skip |
| CoolzTricks | The same women's clothing loot | Multi-product, skip |
| Rogerkart | Renee `myntr.in/LA6hpj` | Seen |
| ONLINE SHOPPING DEALS | PW rover `link.amazon/B0eFPVU04` ₹688 | Seen (#18280) |
| Dealdost | Loot 198 `amzn.to/4srRtaJ` | Seen |
| Hidden Loot | 4× `fkrt.co` | Multi-product, skip |
| IFS Tips | Zepto safewash | Skip (not a product) |
| INDIAN CHEAP DEALS | RR Geyser `link.amazon/B0gERU1zc` | Seen (dup of #11191, re-verified in 12-03b) |
| OMG | Lifetime-free credit card `roar.bank.in` | Skip |
| NonStopDeals | NEW "Upto 90% Off On Caprese Handbags" `fkrt.it/dyoEV7uuuN` | Category sale, skip |
| Loot Deals 24x7, Deal Dibba | Not rendered in the sidebar | Inactive |

## Candidate

None.

## Freshness

| Check | Result |
|---|---|
| IndexNow | Not pinged: 0 pushed, 0 repriced |
| Sitemap / `llms.txt` | No change |

## CEO audit (baseline from SITEMON 12-03c, about 05:07 IST)

| Check | Value | Status |
|---|---|---|
| Prod | 6/6 endpoints return 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,663 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18286 / 18286 (caught up) | OK |
| Posts | 521, 0 coverless, 0 seo-less. 12-03 IST = 0 so far; the CONTENT-SEO slot is at 06:39 IST | OK |
| Session crons | 9/9 | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins with PriceHistory rows: 4 pins cross 7 days on 12-05, 82 more on 12-06.**
- IFS deal-ingest 12-03a is still owed (the IFS cron runs at 06:53 IST).
- Only about 6 of 13 Telegram groups are active.
- IFS redirector is flapping. The thumb-id fallback only finds Amazon.
- #2012: broken Flipkart URL (un-pinned, noindex).
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
