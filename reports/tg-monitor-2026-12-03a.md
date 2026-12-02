# TG-MONITOR tick: 2026-12-03a (about 03:50 IST)

**Result:** **2 new deals pushed LIVE** (#18280, #18281). Both are Amazon, each checked in the logged-in Playwright tab. Bulk push returned 201 with count 2 (2 created). IndexNow: **HTTP 200** (5 URLs).

## Sidebar sweep (13 groups, one eval)

| Group | Newest post | Decision |
|---|---|---|
| Dealzone, CoolzTricks | Multi-brand clothing sale | Skip: not a single product |
| Rogerkart | Myntra brand sale | Skip: sale hub |
| Hidden Loot | 4 links in one post | Skip: multi-product |
| INDIAN CHEAP DEALS | RR geyser | Already seen |
| SB Loots | Promo | Skip |
| NonStopDeals | Last post 5 Oct | Stale group |
| IFS Tips | Zepto | Not a product link |
| ONLINE SHOPPING DEALS | PW solar rover | **Pushed** (B0HMR8QRGC) |
| Dealdost | `amzn.to/4srRtaJ` | **Pushed** (resolved to B0CKRXR836) |

## Pushed

| # | Deal | ID | Price | MRP (off) |
|---|---|---|---|---|
| 1 | [PW Solar Powered Rover STEM Kit for Kids](https://richdeals.in/pw-solar-powered-rover-stem-kit-kids-b0hmr8qrgc) B0HMR8QRGC | #18280 | ₹688 | ₹1,199 (43%) |
| 2 | [ANTIL'S Electric Hot Water Bag (Rechargeable Gel Heating Pad)](https://richdeals.in/antils-electric-hot-water-bag-rechargeable-gel-heating-pad-b0ckrxr836) B0CKRXR836 | #18281 | ₹220 | ₹999 (78%) |

How they were verified:
- Shortlinks resolved with curl first (a shortlink code is not the ASIN).
- Each product page read in the logged-in Playwright Amazon tab: `.a-price-whole` in `#corePriceDisplay`, MRP from `#centerCol`, in stock, add-to-cart present.
- B0CKRXR836: the channel posted ₹198, which is the post-coupon price (₹220 less a 10% clip coupon). The page price ₹220 is what we publish; the coupon is not mentioned in the copy.
- Affiliate `tag=ashoksachdev-21` on `/dp/ASIN`. Images are `m.media-amazon.com` (HEAD 200).
- ₹ guard: every ₹ amount in the title, description and how-to equals the price or MRP.
- Dedup before push: 0 DB rows by productId, `affiliateUrl` containing the ASIN, or slug containing the ASIN. Read back after push: exactly 1 LIVE row per product. Both prod pages return 200.
- `data/tg-multi-seen.json`: 11 keys added (ASINs and shortlink codes), 6,382 total.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (2 slugs + 3 hub URLs): **HTTP 200 for 5 urls** |
| Sitemap | ISR, at most 30 min stale. Not in the top-100 pin set, so out of the deals sitemap and `noindex,follow` by design |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit (about 03:53 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.19s, `/offers` 0.10s, `/blog` 0.56s, `/sitemap.xml` 0.06s, `/feed.xml` 0.08s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,658 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18281 / 18279. Pushed a minute ago; the external broadcast cron picks them up next run | OK |
| Posts | 521, 0 coverless, 0 seo-less. 12-01 = 2, 12-02 = 2, 12-03 = 0 at 03:53 IST (CONTENT-SEO slot about 06:39) | OK |
| Session crons | 9/9 | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- 82 top-100 pins reach 7 days of `priceValidUntil` on 12-06. Reprice them with PriceHistory rows before then.
- IFS redirector flapping. The thumb-id fallback finds Amazon only.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`.
- Only about 6 of 13 Telegram groups are active (NonStopDeals silent since 5 Oct).
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- Tooling: the `reticle` MCP server failed to connect. It is not used by any cron.
