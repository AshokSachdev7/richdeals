# DESIDIME-INGEST tick — 2026-12-04f (~10:31 IST)

**Result:** Stage 1 read the cards only, with no per-deal pages. 33 cards were discovered and 5 Amazon candidates went to PDP checks in the logged-in Playwright tab. 3 passed and were pushed LIVE as **#18365–#18367** (bulk 201, count 3, all `created:true`). 2 were rejected and 1 duplicate was re-checked and left unchanged. IndexNow returned **HTTP 200 for 6 URLs**.

## Funnel

| Stage | Count |
|---|---|
| Cards discovered (`/new` + homepage) | 33 |
| Dropped: junk, grocery or unsupported store | 16 |
| Resolved via visit.desidime.com | 17 |
| Already in the DB (pid, incl. null-pid legacy check) | 3 |
| Rejected in the last 24h | 5 |
| Fresh | 9 |
| Stage-1 verify skips (productLd) | 4 |
| Amazon candidates sent to PDP | 5 |
| PDP PASS | 3 |
| Pushed | **3** |

## Pushed

| Deal | ASIN | ₹ / MRP | PDP read | Affiliate |
|---|---|---|---|---|
| #18365 Elastic Crepe Bandage Sports Wrist Wrap 6cm x 4m | B0BVJDYSHG | 121 / 750 (-84%) | In stock, add-to-cart present | `?tag=ashoksachdev-21` |
| #18366 Bio-th Yellow Lens Night Driving Glasses | B0FX9VMYP7 | 179 / 2,999 (-94%) | In stock, add-to-cart present. An optional 5% coupon is offered; the listed price is the pre-coupon price. | `?tag=ashoksachdev-21` |
| #18367 Crompton Star Lord 5W Round Junction-Box Downlighter | B0CW1WWRV6 | 105 / 250 (-58%) | add-to-cart present | `?tag=ashoksachdev-21` |

All 3 rows were read back from the DB as LIVE with the price and MRP that were pushed. Each title's ₹ matches its numeric price, and every image is from `m.media-amazon.com`.

## Dup re-verify

| Deal | pid | DB ₹ | Now | Action |
|---|---|---|---|---|
| #18303 Orei DA21 | B008EPW7TA | 2,399 | PDP ₹2,399, in stock | Unchanged |
| #18364 H&S 1L (Myntra) | 13277570 | 381 | Same as the card | Unchanged |
| Absorbia | B01GDC0GMA | 899 | Card ₹899 | Unchanged |

## Rejected

- Colgate Maxfresh 300g, B07CHL9P8N: the card says ₹113 but the PDP shows ₹170. Price drift.
- Kohinoor 10W BT speaker, B0GW9HY9T3: "Currently unavailable" with no add-to-cart. Out of stock.
- Stage-1 skips:
  - Plum: no ld+json
  - Foxtale: price drift
  - Neuton (Flipkart): price drift
  - boAt Alpha 35H (Flipkart): price drift

Both Amazon rejects were appended to `data/dd-rejected.json` with a `Date.now()` value (2,623 keys now).

## CEO audit (~10:31 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,745 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18367, 0 min old | OK |
| Posts | 525, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30 to 12-04 = 2 each (#648–#657) | OK |
| Crons | 9/9 (CronList matches the roster) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **IFS returns a Cloudflare 403 to curl (since ~08:55 IST).** Stage 1 of `ingest-ifs-proper.mjs` cannot fetch the listing. Until it is ported, the listing has to be swept through the Playwright tab.
- **Reprice the top-100 pins and write PriceHistory rows: 4 pins pass 7 days on 12-05, 82 on 12-06.**
- The IFS redirector is dead. The thumb-id fallback only works for Amazon.
- Only about 6 of the 13 Telegram groups are active.
- `affiliate()` nulls DesiDime Flipkart `/a/p/b?pid=` URLs.
- #2012 has a broken Flipkart URL (it is un-pinned and noindex).
- Prod has no REVALIDATE_SECRET. Adding one touches credentials, so it is the owner's call.
