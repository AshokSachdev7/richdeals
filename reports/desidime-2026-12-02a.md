# DESIDIME-INGEST tick: 2026-12-02a (about 00:33 IST)

**Result:** **4 new deals LIVE** (#18226–#18229: 2 Flipkart, 2 Amazon) and **2 reprices** (#13228, #10599). The bulk push returned `201 count 4`, all created. IndexNow returned **HTTP 200 for 9 urls** (4 new + 2 repriced slugs, plus 3 hubs). Prod spot-check: the Stony Brook trolley page returns 200.

## Stage 1

| Step | Result |
|---|---|
| Cards (`/new` + homepage) | 34 |
| Resolved to a merchant URL | 21 |
| Already in DB | 7 |
| Rejected in the last 24 h (`dd-rejected.json`) | 6 |
| Fresh | 8 |

## Pushed (4)

| # | Deal | ID | Price | MRP (off) |
|---|---|---|---|---|
| 18226 | Casio Enticer LTP-SN5YGL-2A women's analog watch, blue dial (A2446) | Flipkart `WATHDEZRMACDDHXP` | ₹1,796 | ₹3,595 (50%) |
| 18227 | Stony Brook by Nasher Miles Crystal 55 cm hard-sided cabin trolley, Navy Blue | Flipkart `STCHFF3VKBQVPDJM` | ₹1,099 | ₹17,995 (94%) |
| 18228 | CELLO aluminium non-stick gas sandwich toaster, Black | `B07YQ5SN4H` | ₹327 | ₹545 (40%) |
| 18229 | Solimo round stackable container set, 1900 ml × 4, Blue | `B0BXWQBFXS` | ₹258 | ₹1,999 (87%) |

- **Verify:** Flipkart via `productLd()` (ld+json price within ₹1, InStock). Amazon in the logged-in Playwright tab: `.a-price-whole` in `#corePriceDisplay`, `.basisPrice` MRP, `#availability`, add to cart present.
- **CELLO toaster:** the DesiDime card's ₹196 is the post-coupon price (₹327 less a 40% clip coupon). Published the page price; the copy mentions the coupon without a ₹ figure.
- **Affiliate:** Amazon `/dp/<ASIN>?tag=ashoksachdev-21`; Flipkart `/p/itm…?pid=…&affid=djhackraj`.
- **Dedup:** checked right before the push against `productId`, `affiliateUrl` containing the ID, and slug containing the lowercase ID (covers legacy null-pid rows): 0 hits for all 4.
- **Image:** Amazon `m.media-amazon.com`, Flipkart `rukmini1.flixcart.com`; dry run HEAD 200 for all 4.
- **Copy:** product-page facts only. ₹ guard passed (script-enforced). Ids read back from the DB (the bulk response returns null ids).

## Repriced (2)

| # | Deal | Was | Now |
|---|---|---|---|
| 13228 | Safari Thrive 36L school backpack (`B097GCHTM4`) | ₹679 / ₹1,999 (66%); body copy still said ₹599 / 70% | ₹589 / ₹1,999 (71% off) |
| 10599 | Cello Discovery Pro 1000 W juicer mixer grinder (`B0FG34VR4L`) | ₹3,471 (61%); body copy said ₹4,523 / 50% | ₹4,999 / ₹8,995 (44% off) |

- Both had title/body price mismatches (schema vs visible copy); rewritten in full from product-page facts. The DesiDime card's ₹2,999 for #10599 is wrong; the product page reads ₹4,999.
- `PriceHistory` row written for each. Slugs and affiliate URLs unchanged.

## Repost re-verified (no change)

| # | Deal | Product page / DB |
|---|---|---|
| 18214 | MollisHomes comforter (`B0HF7TC11F`) | ₹699 / ₹3,999, already correct |
| 11191 | `B0D8LH326T` | ₹5,749, matches |
| 18188 | `B0941833RB` | ₹845, matches |
| 18210 | Yogabar | ₹799, matches |
| 8966 | `B0GVKJTS9L` | DesiDime card already known stale; DB kept |

## Rejected / skipped

| Candidate | Reason |
|---|---|
| Hamaramall hair dryer ₹180, straightener comb ₹140, straightener ₹230 | No ld+json on the product page; price unverifiable |
| JioMart Realme Buds Wireless 3 Neo ₹999 | No ld+json; price unverifiable |
| Amazon FunZone `/b?node=` | Category page |
| Tata Hing (JioMart), Motorola g37, ViewSonic 27", Mivi H880 (Flipkart), Senco silver (Instamart), X card post | Already in the 24 h reject list |

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (6 slugs): **HTTP 200, 9 urls** |
| Sitemap | ISR, at most 30 min stale. These deals are outside the top-100 index set, so noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,606 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18229 (this tick); cursor 18225. External cron picks up #18226–#18229 next runs | OK |
| Posts | 519. 12-02 IST = 0 at 00:33 IST; CONTENT-SEO fires about 00:39 IST. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector was dead in 12-01k and 12-01l. The thumb-id fallback finds Amazon products only, so Flipkart cards are lost.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- New: Hamaramall and JioMart product pages serve no ld+json, so `productLd()` cannot verify them (4 cards skipped this tick). Fallback would be a store-specific price regex like the Shopsy one.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
