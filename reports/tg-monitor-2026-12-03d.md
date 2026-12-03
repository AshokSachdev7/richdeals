# TELEGRAM-DEAL-MONITOR tick: 2026-12-03d (about 06:45 IST)

**Result:** **0 new deals, 0 candidates.** No group's latest message changed since 12-03c. Nothing was pushed or repriced, so no IndexNow ping was sent.

## Sidebar read

Playwright profile richDeals, `web.telegram.org/a/`, one `browser_evaluate` over `.chat-list .ListItem.Chat`. Groups from `data/tg-groups.json` (13).

| Group | Latest message | Outcome |
|---|---|---|
| RichDeals | Snitch ₹300 (#18286) | Our own channel, skip |
| SB Loots | Settings post | No deal |
| Dealzone | Women's clothing loot (Tokyo Talkies / Sassafras / Kotty), 3× `amzn.to` | Seen, multi-brand |
| CoolzTricks | The same loot | Seen |
| Rogerkart | Renee `myntr.in/LA6hpj` | Seen |
| ONLINE SHOPPING DEALS | PW rover `link.amazon/B0eFPVU04` ₹688 | Seen (#18280) |
| Dealdost | Loot 198 `amzn.to/4srRtaJ` | Seen |
| Hidden Loot | 4× `fkrt.co` | Multi-product, skip |
| IFS Tips | Zepto safewash | Skip (not a product) |
| INDIAN CHEAP DEALS | RR Geyser `link.amazon/B0gERU1zc` | Seen (dup of #11191, re-verified 12-03b) |
| OMG | Credit card `roar.bank.in` | Skip |
| NonStopDeals | Caprese `fkrt.it/dyoEV7uuuN` | Category sale, skip |
| Loot Deals 24x7, Deal Dibba | Not rendered in the sidebar | Inactive |

## Candidate

None.

## Freshness

| Check | Result |
|---|---|
| IndexNow | Not pinged: 0 pushed, 0 repriced |
| Sitemap / `llms.txt` | No change |

## CEO audit (about 06:40 IST)

| Check | Value | Status |
|---|---|---|
| Prod | 6/6 endpoints return 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,663 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18286 / 18286 (caught up) | OK |
| Posts | 521, 0 coverless, 0 seo-less. 12-03 IST = 0 so far; CONTENT-SEO tick owes 1 (running next) | WATCH |
| Session crons | 9/9 | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins with PriceHistory rows: 4 pins cross 7 days on 12-05, 82 more on 12-06.**
- IFS deal-ingest 12-03a is still owed (the IFS cron runs at 06:53 IST).
- Only about 6 of 13 Telegram groups are active.
- IFS redirector is flapping. The thumb-id fallback only finds Amazon.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`.
- #2012: broken Flipkart URL (un-pinned, noindex).
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
