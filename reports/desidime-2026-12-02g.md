# DESIDIME-INGEST tick: 2026-12-02g (about 12:36 IST)

**Result:** **5 new deals pushed LIVE** (#18275 to #18279). All 5 are Amazon, each checked in the logged-in Playwright tab with an exact card-price match and add-to-cart present. Bulk push returned 201 with count 5 (5 created). 9 rejected after verification. IndexNow: **HTTP 200** (8 URLs).

## Stage 1

| Step | Count |
|---|---|
| Cards (`/new` + homepage) | 37 |
| Dropped by JUNK / GROCERY / non-product filters | 8 |
| Resolved to a merchant URL | 26 |
| Already in DB (dups) | 4 |
| Rejected within the last 24h (skipped) | 8 |
| Fresh candidates verified | 14 |
| Accepted | 5 |

## Pushed

| # | Deal | ID | Price | MRP (off) |
|---|---|---|---|---|
| 1 | [Naturali Scalp Clarifying Anti-Dandruff Shampoo (200 ml)](https://richdeals.in/naturali-scalp-clarifying-anti-dandruff-shampoo-200ml-b0fyppx537) B0FYPPX537 | #18275 | ₹179 | ₹349 (49%) |
| 2 | [SOULWIT Earpads for Sony WH-1000XM4 (Black)](https://richdeals.in/soulwit-earpads-sony-wh-1000xm4-black-b09bw32zcz) B09BW32ZCZ | #18276 | ₹1,000 | ₹2,000 (50%) |
| 3 | [Snaptron Magnetic Building Blocks (40 pcs)](https://richdeals.in/snaptron-magnetic-building-blocks-40-pcs-b091nsqhyp) B091NSQHYP | #18277 | ₹1,299 | ₹9,999 (87%) |
| 4 | [&Love Muse Perfume Gift Pack (50 ml EDP + body spray)](https://richdeals.in/and-love-muse-perfume-gift-pack-50ml-edp-body-spray-b093bz3chg) B093BZ3CHG | #18278 | ₹599 | ₹1,500 (60%) |
| 5 | [FIFINE AmpliGame A6V USB Gaming Microphone (White)](https://richdeals.in/fifine-ampligame-a6v-usb-gaming-microphone-white-b09v12pt9h) B09V12PT9H | #18279 | ₹2,990 | ₹6,990 (57%) |

How they were verified:
- Each Amazon product page was read in the logged-in Playwright tab: `.a-price-whole` in `#corePriceDisplay` equal to the card price, MRP read from `#centerCol` (the basis-price selector returns per-unit rates on some pages), and add-to-cart present.
- Affiliate `tag=ashoksachdev-21` on `/dp/ASIN`; DesiDime's `desidime01-21` tag stripped.
- Images are `m.media-amazon.com` hiRes files.
- ₹ guard: every ₹ amount in the title, description and how-to equals the price or MRP.
- Dedup before push: 0 DB rows by productId, by `affiliateUrl` containing the ASIN, or by slug containing the ASIN (catches legacy null-pid rows). Read back after push: exactly 1 LIVE row per product at the prices above. All 5 prod pages return 200.

## Rejected

| Deal | ID | Reason |
|---|---|---|
| Yale smart lock | B08YRRD6TX | Card ₹10,625, page ₹11,499 (drift ₹874) |
| PROTOUCH | B0BQF5Y81T | Card ₹2,649, page ₹2,699 (drift ₹50) |
| boAt Stone 1800 | B0CG6LP1MS | Page returned empty, price not verifiable |
| Dabur (₹50) | B00CNOBEZG | Low-ticket FMCG |
| Softsens (₹228) | B07BT7J88B | Low-ticket FMCG |
| Ajio Shein | dd772c3a9802 | No ld+json on the product page |
| Hamaramall | b6f2088a0558 | No ld+json on the product page |
| realme P4 Lite (Flipkart) | MOBHN7A8CMJGRACT | Price drift |
| X card | f6f1b0f2a65e | Not a product |

All 9 were written to `data/dd-rejected.json` with `Date.now()` values.

## Dups (already in DB)

VW washer B0DV43D663, Zebronics Thunder Neo B0FDQD6Y2K, FREEMANS tape B010M5GQ78, YogaBar PSLHEBMHRACZVBCZ.

## Skipped (rejected within 24h)

Motorola G77 Power, Crompton B0B65NQBQS, Acer KA222Q, HP KM190, JioMart hing, Motorola g37, ViewSonic 27", Senco silver.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (5 slugs + 3 hub URLs): **HTTP 200 for 8 urls** |
| Sitemap | ISR, at most 30 min stale. The new deals are not in the top-100 pin set, so they stay out of the deals sitemap and are `noindex,follow` by design |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit (about 12:36 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.16s, `/offers` 0.09s, `/blog` 0.52s, `/sitemap.xml` 0.06s, `/feed.xml` 0.07s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,656 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18279 / 18274. The 5 deals were pushed minutes ago; the external broadcast cron picks them up next run | OK |
| Posts | 521, 0 coverless. 12-01 IST = 2. 12-02 IST = 2 | OK |
| Session crons (CronList vs roster) | 9/9 present | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- 82 top-100 pins reach 7 days of `priceValidUntil` on 12-06. Reprice them with PriceHistory rows before then.
- IFS redirector flapping. The thumb-id fallback finds Amazon only.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`. The pid could be rebuilt into a `/p/itm` URL.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- Tooling: the `reticle` MCP server failed to connect this session. It is not used by any cron.
