# DESIDIME-INGEST tick: 2026-12-01b (about 02:28 IST)

**Result:** **0 new deals. 0 reprices. 1 new reject.** The only fresh candidate, a Myntra perfume, failed price verification: the card said ₹560 but the product page says ₹960. Nothing was pushed, so there were no slugs to send to IndexNow.

## Stage 1 (cards only, no per-deal pages)

| Step | Count |
|---|---|
| Cards discovered (`/new` + homepage) | 32 |
| Dropped by JUNK / GROCERY filters, other stores or no single-product resolve | 22 (app-store links, Amazon rewards, Instamart and bank-card offers) |
| Resolved to a single product | 3 |
| Already in the DB (repost) | 1: Odonil B0F4RHPBYK, card ₹110 |
| Rejected in the last 24 h (`dd-rejected.json`) | 1: Instamart Senco 10 g silver |
| Fresh candidates | 1 |

## Verification

| ID | Product | Card | Product page (ld+json) | Verdict |
|---|---|---|---|---|
| Myntra 38278436 | Tonino Lamborghini Men Tecno Oriente EDT, 100 ml | ₹560 (M.R.P. ₹4,000) | **₹960** | **Rejected:** ₹400 drift, far over the ±₹1 limit. The card price is probably bank- or coupon-gated. Added to `data/dd-rejected.json` with the current timestamp (`Date.now()`). The InRDeals link was never pushed |

### Repost already live

| ID | Product | Live | Action |
|---|---|---|---|
| B0F4RHPBYK | Odonil neem blocks (#6422) | ₹397 | Unchanged. The product page was re-read at about 01:47 IST in tg-monitor 12-01b, which repriced it from ₹308 to ₹397 / M.R.P. ₹450. The card's "₹110" matches no price on the product page (same post as the Telegram cross-post) |

## Freshness

| Check | Result |
|---|---|
| IndexNow | Not run: 0 slugs pushed or repriced |
| Sitemap / `llms.txt` | No change |

## CEO audit (about 02:28 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.19s, `/offers` 0.09s, `/blog` 0.58s, `/sitemap.xml` 0.08s, `/feed.xml` 0.08s, `/api/deals` 0.13s, all 200 | OK |
| LIVE / PENDING_REVIEW | 17,446 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18069, 85 min old (normal for overnight) | OK |
| Broadcast cursor | 18069 = DB max | OK |
| Posts | 518 total, 0 coverless, 0 SEO-less. Posts per day (IST) from 11-23: 2, 2, 2, 0 (11-26, old, already flagged), 2, 2, 2, 2. 12-01 = 1 so far; CONTENT-SEO adds the second at about 06:39 IST | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback covers part of it.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
