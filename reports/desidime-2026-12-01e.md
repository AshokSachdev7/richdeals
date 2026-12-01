# DESIDIME-INGEST tick: 2026-12-01e

**Result:** **3 new deals LIVE** (#18071–#18073). The bulk push returned `201 count 3`, with all 3 created. IndexNow returned **HTTP 200 for 6 urls** (3 slugs plus 3 hubs). All 3 pages return 200 on prod.

## Fix shipped: Flipkart URLs were being silently dropped

`affiliate()` in `apps/api/scripts/lib/ingest-common.mjs` only accepted Flipkart paths shaped `/<slug>/p/itm<hex>`. Since 12-01, DesiDime visit links have also been resolving to two other shapes:

- `/<slug>/p/itm?pid=…` (a bare `itm` with no hex suffix);
- `/p/p/item?pid=…`.

Flipkart serves the PDP (with ld+json) for both of these from the `pid`. The old regex returned `null` for them, so these cards were written to `data/dd-dead.json` as dead links. They were real, buyable products.

- **Fix:** the regex now also accepts a bare `itm` and `/p/item`.
- **Still rejected:** `/desidime/p/desidime_deals`, the tracking landing page.
- **Tested shapes:** bare-itm, `/p/p/item` and full-itm are accepted; the tracking landing is rejected.
- **Recovery:** 4 card ids that had been wrongly dead-listed (2204326, 2204327, 2204328, 2204331) were removed from `dd-dead.json` (1468 → 1464 entries) and re-verified.

## Source note

The script's own fetch of `/new` (Chrome/126 UA) got a Cloudflare challenge page on the rerun: 5,576 bytes and 0 cards. Plain curl with a Chrome/131 UA got 200, so this tick's cards were parsed from that fetch.

Not changed in this tick. If the script keeps getting challenged, bump its UA.

## Pushed (3)

| # | Deal | Store | Price | MRP | Verify |
|---|---|---|---|---|---|
| 18071 | Arrow Sport Men Slim Fit Checkered Casual Shirt, Black (`SHTHEZFHQYMXRZGG`) | Flipkart | ₹735 | ₹2,299 (68% off) | ld+json ₹735, InStock |
| 18072 | Sturlite Ray 22 W LED Batten 6500K (`B0D2NGZXMJ`) | Amazon | ₹559 | ₹1,996 (72% off) | Playwright PDP: In stock, add to cart present, no coupon |
| 18073 | PRIME DEALS 2 in 1 Bulldozer + Excavator toy (`B08RWFJLTZ`) | Amazon | ₹200 | ₹999 (80% off) | Playwright PDP: In stock, add to cart present |

**Dedup:** no existing row for any of the 3 ids, checked by `productId`, by `affiliateUrl` containing the id, and by `slug` containing the id (which also covers legacy rows with a null productId). Images are from the marketplace CDNs and every one returned HEAD 200.

## Rejected

| Card | Reason |
|---|---|
| U.S. Polo shirt (2204328) | ₹920, OutOfStock |
| Levi's 512 (2204327) | ₹768, OutOfStock |
| Cauvery study table (2204331) | Price drift: card ₹950, live ₹1,000 |
| Zebronics 9400 Pro | Price drift: card ₹6,751, live ₹7,499 |
| Odonil (`B0F4RHPBYK`) | Duplicate, already LIVE as #6422 |
| Instamart Senco silver | Rejected in the last 24h |

Dropped on a transient failure; these will be retried next tick: Levi's slim, DSC bat, Amazon Basics ring light, MATTLOOK, Zebronics Sonic POD S.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (3 slugs): HTTP 200, 6 urls |
| Sitemap | ISR, at most 30 min stale. These new deals are outside the top-100 index set, so they are noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,450 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18073 (this tick) | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback covers part of it.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
