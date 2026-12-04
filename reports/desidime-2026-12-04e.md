# DESIDIME tick — 2026-12-04e (~08:27 IST)

**Result:** Stage 1 found 27 cards. 7 resolved to a product: 1 was already in the DB and 6 were rejected within the last 24h. **0 fresh deals and 0 pushed.** No bulk POST was sent and IndexNow was **skipped (0 slugs)**.

## Funnel

| Stage | Count |
|---|---|
| Discovered (`/new` + homepage) | 27 |
| Dropped as JUNK/GROCERY/other store/hub | 18 (plus TCL TV hub dropped at resolve) |
| Resolved to a product | 7 |
| Already in DB (pid, legacy null-pid rows included) | 1 |
| Rejected within 24h (`data/dd-rejected.json`) | 6 |
| Fresh | 0 |
| Pushed | **0** |

## Dup re-verify

| Deal | pid | DB ₹ | Card ₹ | Action |
|---|---|---|---|---|
| #18302 Absorbia | B01GDC0GMA | 899 | 899 | None. The card has not changed since the 04d PDP read (₹899, ~2h ago). |

## Rejected within 24h (carried from 04d)

- LG 12kg front-load washer, Flipkart WMNHPYFHXFDMHGHB: the card price is the HDFC card price.
- LG Smart TV deals, Flipkart TVSHMYS2MNYXPFDX: hub page.
- Ajio Big Bold Sale: sale hub.
- Year-End Card Check: not a product.
- Instamart Senco 10g silver: SBI debit-card price.
- Vergo Transform chair, Amazon B0DNN9DFQ8: price drift.

## CEO audit (~08:27 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,741 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18363, ~199 min old | OK. Overnight lull. IFS runs next at 08:53. |
| Posts | 525, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30 to 12-04 = 2 each (#648–#657) | OK |
| Crons | 9/9 (CronList matches roster) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins and write PriceHistory rows: 4 pins pass 7 days on 12-05, 82 on 12-06.**
- The IFS redirector is dead. The thumb-id fallback only works for Amazon.
- Only about 6 of the 13 Telegram groups are active.
- `affiliate()` nulls DesiDime Flipkart `/a/p/b?pid=` URLs.
- #2012 has a broken Flipkart URL (it is un-pinned and noindex).
- Prod has no REVALIDATE_SECRET. Adding one touches credentials, so it is the owner's call.
