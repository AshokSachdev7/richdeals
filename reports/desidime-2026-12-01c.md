# DESIDIME-INGEST tick: 2026-12-01c (about 04:27 IST)

**Result:** **0 new deals. 0 reprices.** Stage 1 found nothing fresh: 1 dedup hit (already handled) and 1 card still inside its 24h reject window. Nothing was pushed, so there were no slugs to send to IndexNow.

## Discovery (`ingest-desidime.mjs`, cards only)

| Step | Count |
|---|---|
| Cards discovered (`/new` + homepage, after `dd-dead.json`) | 25 |
| Dropped by JUNK / GROCERY / RESTRICTED | 23 |
| Product-resolved | 2 |
| Already in DB | 1 |
| Rejected in the last 24h | 1 |
| Fresh | **0** |

## Resolved cards

| ID | Product | Card | Verdict |
|---|---|---|---|
| Amazon B0F4RHPBYK | Odonil bathroom air freshener, 384 g | ₹110 | Dedup hit: LIVE #6422 at ₹397. Same post as 12-01b; the product page was re-read at about 01:47 IST (tg-monitor 12-01b) and the card's ₹110 matches no price there. Unchanged |
| Instamart 436a250f68ac | Senco 10 g silver @ ₹1,509 with SBI Visa Debit | none | Skip: `rej24h` (bank-gated, not a product price) |

## Freshness

| Check | Result |
|---|---|
| IndexNow | Not run: 0 slugs pushed or repriced |
| Sitemap / `llms.txt` | No change |

## CEO audit (about 04:27 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.20s, `/offers` 0.11s, `/blog` 0.60s, `/sitemap.xml` 0.08s, `/feed.xml` 0.10s, `/api/deals` 0.13s, all 200 | OK |
| LIVE / PENDING_REVIEW | 17,447 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18070, 101 min old (normal for overnight) | OK |
| Broadcast cursor | 18070 = DB max | OK |
| Posts | 518, 0 coverless, 0 SEO-less. Posts per day (IST) from 11-24: 2, 2, 0 (11-26, old, already flagged), 2, 2, 2, 2. 12-01 = 1 so far; CONTENT-SEO adds the second at about 06:39 IST | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback covers part of it.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
