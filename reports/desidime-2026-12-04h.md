# DESIDIME tick — 2026-12-04h (~14:33 IST)

**Result:** Read 20 cards from `/new`. The homepage fetch returned 0 cards (a 5,567-byte shell). **2 new deals pushed LIVE** (#18375 Just Herbs on Amazon, #18376 MILTON on Flipkart). 1 deal was rejected for price drift. **IndexNow returned HTTP 200 for 5 URLs** (2 slugs plus 3 hubs). **This was the last desidime cron run:** job 36ff215e (`13 */2 * * *`) hit its 7-day expiry and was deleted by the scheduler. It was not recreated; the owner can say "restore all crons".

## Funnel

| Stage | Count |
|---|---|
| Cards (`/new`, homepage 0) | 20 |
| Dropped by filters or store | 11 |
| Resolved to a single product | 3 |
| Already in the DB (pid, including null-pid legacy rows) | 0 |
| Rejected in the last 24h | 0 |
| Price-verified PASS | 2 |
| Rejected | 1 (price drift) |
| Pushed | **2** (HTTP 201, count 2, both NEW) |

## Pushed

| Deal | Store | pid | ₹ | MRP | Verify | Affiliate |
|---|---|---|---|---|---|---|
| #18375 Just Herbs Perfume Spray for Men (DD 2205916) | Amazon | B0CYSWYSD5 | 227 | 649 (-65%) | PDP `.a-price-whole` ₹227, in stock, add-to-cart present. couponNote: "Apply the 4% coupon on Amazon to pay about ₹218" | `tag=ashoksachdev-21` |
| #18376 MILTON Aura 1000 Thermosteel Bottle 1L (DD 2205904) | Flipkart | BOTGFKXH5YHYGYWG | 886 | 1,270 (-30%) | productLd OK | `affid=djhackraj` |

The Amazon PDP MRP read as ₹4.54, which is a per-unit rate, so the DesiDime MRP of ₹649 was used instead.

## Dup re-verify

None.

## Rejected

- Samsung Galaxy Book6 (DD 2205915, Flipkart): the listing says ₹58,405 but the live price is ₹80,990. Price drift.

## Skipped (11)

- Grocery filter: Tej Patta, Chilli Powder.
- Other store or unresolved: Jack & Jones, Bata, MacBook Air M5, Prestige, PHILIPS ×2, Havells.
- Junk filter: Magicpin, Gpay.

## CEO audit (~14:33 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,754 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18376, 1 min old | OK |
| Posts | 525, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30 to 12-04 = 2 each (12-04: #656, #657) | OK |
| Crons | **4/9.** CronList: CONTENT-SEO `9 */6`, AI-OVERVIEW `9 11 * * 3`, SCHEMA-AUDIT `9 4`, SEO-AUDIT-FIX `28 5`. Expired at 7 days and not recreated: TG 39fa5754, INDEXNOW 2096fc2b, SITEMON a69a0b77, IFS f2d3ad35, desidime 36ff215e | FLAG |
| Unpushed commits | 0 before this report | OK |

## Rot flagged

- **No scheduled deal ingest is left.** TG, IFS and desidime have all expired, so the only new deals will come from manual ticks. The owner can say "restore all crons" to bring all 5 back.

## Still open (carried)

- **Reprice the top-100 pins and write PriceHistory rows: 4 pins pass 7 days on 12-05, 82 on 12-06.**
- The IFS 12-04e tick did not ship. The 38 resolved ASINs are in the session scratchpad (`ifs-asin-res.json`).
- The IFS redirector is dead. The thumb-id fallback only works for Amazon.
- Only about 6 of the 13 Telegram groups are active.
- `affiliate()` nulls DesiDime Flipkart `/a/p/b?pid=` URLs.
- #2012 has a broken Flipkart URL (it is un-pinned and noindex).
- Prod has no REVALIDATE_SECRET. Adding one touches credentials, so it is the owner's call.
