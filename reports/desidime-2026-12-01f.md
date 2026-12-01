# DESIDIME-INGEST tick: 2026-12-01f (about 10:32 IST)

**Result:** **9 new deals LIVE** (#18079–#18087): 6 from Amazon and 3 from Flipkart. The bulk push returned `201 count 9`, with all 9 created. IndexNow returned **HTTP 200 for 12 urls** (9 slugs plus 3 hubs). All 9 pages return 200 on prod.

## Discovery

| Step | Result |
|---|---|
| Stage 1 (`/new` + homepage cards, no per-deal fetch) | 35 cards. The Chrome/126 UA got 200 (389,905 bytes), so no UA bump was needed |
| Dropped: JUNK/GROCERY filters or a non-product store | 13 |
| Resolved to a product (`visit.desidime.com` → merchant URL) | 20 |
| Already in the DB | 4 |
| Rejected within the last 24 h | 2 |
| Fresh candidates | 14 |
| Script-side skip (productLd drift or out of stock) | 3 |
| PDP verify → dedup → push | 9 passed, 2 rejected for price drift |

## Pushed (9)

| # | Deal | Price | MRP | Verify |
|---|---|---|---|---|
| 18079 | 3-stage manual knife sharpener (`B0DMWFKF3C`) | ₹159 | ₹999 (84% off) | Playwright PDP: price, in stock, add to cart present |
| 18080 | Spray mop, 360° rotating head (`B0HD6P99CF`) | ₹499 | ₹899 (44% off) | Same checks |
| 18081 | Spotzero by Milton carpet duster, aqua green (`B075XSVLTM`) | ₹81 | ₹230 (65% off) | Same checks |
| 18082 | Chakaachak Eazo multipurpose wiper (`B0C8NPRH7Z`) | ₹55 | ₹70 (21% off) | Same checks |
| 18083 | Lifelong spray mop, stainless steel handle (`B0FHH4YDJX`) | ₹599 | ₹1,999 (70% off) | Same checks |
| 18084 | HRX Parabola 3-piece hard-shell luggage set, Haileys Black (`B0HHPBQKPB`) | ₹3,799 | ₹34,999 (89% off) | Same checks |
| 18085 | Reebok Men Sole Atlas flip flops, red (`SFFHCTZZQZJHZN97`) | ₹454 | ₹1,299 (65% off) | Flipkart ld+json via curl: matches the card, InStock |
| 18086 | Skybags Vesper 40 L laptop backpack (`BKPH2TTAKNCG7WZ7`) | ₹1,189 | ₹3,300 (64% off) | Same checks |
| 18087 | American Tourister Sigma 34 L laptop backpack (`BKPHP2SGQEAGQG5F`) | ₹999 | ₹3,000 (67% off) | Same checks |

- **Affiliate links:**
  - Amazon: `/dp/ASIN?tag=ashoksachdev-21`
  - Flipkart: `/p/itm…?pid=…&affid=djhackraj`, with DesiDime's `salescueli` affid stripped
- **Dedup:** none of the 9 matched an existing row by `productId`, by `affiliateUrl` containing the id, or by `slug` containing the lowercase id (the slug check also covers legacy rows with a null productId).
- **Images:** from `m.media-amazon.com` and `rukmini1.flixcart.com`; all returned HEAD 200.

## Rejected

| Card | Reason |
|---|---|
| Lifelong projector (`B0DHKCYBT2`) | Price drift: card ₹6,708, PDP ₹6,758. The card price assumed an HDFC bank offer |
| Lifelong air purifier (`B0FRG6HCBD`) | Price drift: card ₹8,949, PDP ₹8,999. Also an HDFC bank-offer price |
| Dollar Bigboss (`BRFG9NRFE3DPUDYC`) | productLd price drift |
| Reebok running shoes (`SHOGVGCRRWKTTKZY`) | Out of stock |
| Laptop table (`PLLG7MFFQZW7YGZ6`) | productLd price drift (card ₹105) |
| GoDaddy, Bajaj | Not a product (a domain offer and a bank transaction offer) |
| 1mg free test, Senco silver on Instamart | Rejected within the last 24 h |
| Gladiadora sponge, 2 Gap tops, Amazon Basics 20,000 mAh power bank | Already LIVE |

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (9 slugs): **HTTP 200, 12 urls** |
| Sitemap | ISR, at most 30 min stale. These new deals are outside the top-100 index set, so they are noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,464 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18087 (this tick); cursor 18078. The external broadcast cron will pick up #18079–#18087 on its next run | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback (now reading og:image) covers part of it.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
