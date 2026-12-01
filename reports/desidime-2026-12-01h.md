# DESIDIME-INGEST tick: 2026-12-01h (about 14:25 IST)

**Result:** **0 new deals.** The one fresh candidate failed price verification. Nothing was pushed, so there was no IndexNow ping.

## Discovery

| Step | Result |
|---|---|
| Stage 1, first run | Both `/new` and the homepage returned the Cloudflare "Just a moment..." page: 0 cards (5,576 and 5,567 bytes) |
| Stage 1, rerun (no script change) | `/new` still blocked (5,576 bytes); the homepage loaded: **14 cards** |
| Dropped: JUNK/GROCERY filters, non-product, or unresolved | 8 (incl. a Myntra Bla Bli Blu perfume brand page and two unresolved visit links: the Amazon Basics sandwich maker, already LIVE as #8966 at ₹791, and the Mivi Fort Sonic 800) |
| Resolved to a product | 3 |
| Already in the DB | 0 |
| Rejected within the last 24 h | 2 |
| Fresh candidates | 1 |
| Verify → push | 0 passed, 1 rejected |

## Rejected

| Card | Reason |
|---|---|
| Mivi Fort H880 soundbar, Flipkart (`ACCH3MUYHQXZ84PF`) | Price drift: card ₹9,764, but ld+json `livePrice` is ₹64,999. Written to `dd-rejected.json` |
| Senco 10 g silver (Instamart), X card-check offer | Rejected within the last 24 h |

## Freshness

| Check | Result |
|---|---|
| IndexNow | Not pinged: nothing was pushed |
| Sitemap / `llms.txt` | No change |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,505 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18128 (0.67 h old); cursor 18128, so the broadcast is caught up | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- DesiDime `/new` is behind a Cloudflare challenge on two runs in a row. The homepage still loads. If `/new` keeps failing, card yield drops by about half.
- The IFS redirector is dead. The thumb-id fallback recovered 15 of 46 ids in ingest 12-01g.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
