# TELEGRAM-DEAL-MONITOR tick: 2026-12-02a (about 00:53 IST)

**Result:** **4 new deals LIVE** (#18230–#18233: 3 Amazon, 1 Flipkart) and **3 reprices** (#3405, #2209, #11562). The bulk push returned `201 count 4`, all created. IndexNow returned **HTTP 200 for 10 urls** (4 new + 3 repriced slugs, plus 3 hubs). Prod spot-check: the Flash Tech skates page returns 200.

## Pushed (4)

| # | Deal | ID | Price | MRP (off) |
|---|---|---|---|---|
| 18230 | Flash Tech Pro adjustable inline skates for kids, light-up wheels, Red (size L) | `B0H5R3B54D` | ₹794 | ₹2,880 (72%) |
| 18231 | Engage Brazilian Maracuja Wine EDP for women, 50 ml | `B0G25MTZD3` | ₹157 | ₹525 (70%) |
| 18232 | Casio Vintage A168XES-1BDF unisex digital watch, black dial, transparent strap (D306) | `B0C8FY7C29` | ₹2,290 | ₹2,695 (15%) |
| 18233 | THE MAN COMPANY Black EDT for men, 100 ml | Flipkart `PERGUEAMNKDK593K` | ₹499 | ₹2,499 (80%) |

- **Verify:**
  - Amazon in the logged-in Playwright tab: `.a-price-whole` in `#corePriceDisplay`, `.basisPrice` MRP, `#availability`, add to cart present.
  - Flipkart: ld+json read in a Playwright tab.
- **TMC:** the channel said ₹474, which is likely after an offer. Published the product-page price, ₹499.
- **Affiliate:** Amazon `/dp/<ASIN>?tag=ashoksachdev-21`; Flipkart `/p/itm…?pid=…&affid=djhackraj`.
- **Dedup:** checked right before the push against `productId`, `affiliateUrl` containing the ID, and slug containing the lowercase ID: 0 hits for all 4.
- **Image:** dry run HEAD 200 for all 4. The skates image is keyed to the landing colour.
- **Copy:** product-page facts only, ₹ guard enforced by the script. Ids were read back from the DB.

## Repriced (3)

| # | Deal | Was | Now |
|---|---|---|---|
| 3405 | Dove Intense Repair shampoo 650 ml (`B00CQ41JE4`) | ₹476 / ₹1,082; body copy said ₹400 | ₹409 / ₹1,082 (62% off) |
| 2209 | Vaseline Cocoa Glow lotion 600 ml (`B09DC9B71T`) | ₹313 / ₹905 (65%) | ₹362 / ₹930 (61% off) |
| 11562 | Milton Steel Seal 750, set of 2 (`B0G34Z8ZP2`) | ₹349 / ₹399 (13%) | ₹302 / ₹360 (16% off); only 2 left |

- Title and body were rewritten so every ₹ figure matches the numeric price. A `PriceHistory` row was written for each, and slugs and affiliate URLs are unchanged.
- The #2209 slug still says `65-off`. It was left as is because a slug change would 404 the old URL.

## Repost re-verified (no change)

| # | Deal | Product page |
|---|---|---|
| 10203 | Dabur Dant Rakshak 700 g | ₹275 / ₹418. Rogerkart's ₹109 is wrong |
| 16920 | Sony MDR-ZX310AP | ₹851 / ₹2,190 |
| 6473 | Park Avenue Voyage (`B084ZGRVX7`) | ₹159 vs DB ₹160, within ±₹1 |
| 11191 | RR water heater (`B0D8LH326T`) | ₹5,749, matches |
| 10599 | Cello juicer (`B0FG34VR4L`) | ₹4,999. The channel's ₹2,999 is post-coupon or wrong |
| 352 | Everyuth | DB ₹202 |
| 18228 | CELLO toaster | ₹327. Dealzone's ₹196 is post-coupon |

## Rejected / skipped

| Candidate | Reason |
|---|---|
| Yardley Morning Dew 100 ml (`B07FK733X4`) | Product page ₹342 / ₹549 vs channel ₹188; the deal is over |
| Himalaya Erina-EP 450 ml (`B075GQFB2M`) | ₹525 / ₹571 (8%), not a deal; Rogerkart prices did not match |
| Milton Sherry tiffin 520 ml (`B0FH6RY241`) | ₹209 / ₹250 (16%); bare-price post that cannot be matched |
| Gear Floral Bloom 30L backpack (`B0C3MNSX8G`) | No price and no add to cart (unavailable) |
| `B0GSZYPF15`, `B0FKMKKD9T` | Already seen and rejected earlier |
| Range and multi-product posts (Popwings, USPA, Revlon, Fort Collins, kurta, Gear, Symbol, Lakme, Aqua Red `myntr.it`) | Not single-product |
| Rogerkart `/r/` links that did not resolve | Unresolved |

## Sidebar read

- One `browser_evaluate` call read all 13 groups from the Playwright `richDeals` profile.
- Active this tick: SB Loots, Rogerkart, Dealzone (mirrors SB Loots) and CoolzTricks.
- Shortlinks were resolved before dedup.
- `tg-multi-seen.json` gained 12 IDs (6,365 total).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (7 slugs): **HTTP 200, 10 urls** |
| Sitemap | ISR, at most 30 min stale. New deals are outside the top-100 index set, so they are noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,610 / 0 (EXPIRED 473) | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18233 (this tick); cursor 18229. The external cron picks up #18230–#18233 on its next runs | OK |
| Posts | 520, 0 coverless, 0 SEO-less. 12-01 IST = 2. 12-02 IST = 1 at 00:53 IST; the next CONTENT-SEO tick (about 06:39 IST) brings it to 2 | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector was dead in 12-01k and 12-01l. The thumb-id fallback finds Amazon products only, so Flipkart cards are lost.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
