# TG-MONITOR tick: 2026-12-01w (about 22:50 IST)

**Result:** **7 new deals LIVE** (#18211–#18217: 6 Amazon, 1 Flipkart) and **1 reprice** (#7671). The bulk push returned `201 count 7`, all created. IndexNow returned **HTTP 200 for 11 urls** (7 new + 1 repriced slug, plus 3 hubs). Prod spot-check: the Safari backpack page returns 200.

## Pushed (7)

| # | Deal | ID | Price | MRP (off) | Source |
|---|---|---|---|---|---|
| 18211 | Safari Slate 19-inch leather backpack with laptop compartment, Black | `B0HJD7BKW7` | ₹999 | ₹2,749 (64%) | SB Loots 21:27 (missed last tick) |
| 18212 | Shoe-cleaning wet wipes, 160 (2 × 80) | `B0GQTNVHGQ` | ₹129 | ₹599 (78%) | SB Loots 21:33 (missed last tick); 3% clip coupon also on the PDP |
| 18213 | BSB HOME 155 GSM printed double-bed quilt, 90 × 90 in, Charcoal Grey | `B0HNKDFSNQ` | ₹1,499 | ₹2,999 (50%) | SB Loots 21:58; 2% clip coupon also on the PDP |
| 18214 | MollisHomes reversible microfiber double comforter, 180 GSM, Ocean Green | `B0HF7TC11F` | ₹699 | ₹3,999 (83%) | SB Loots 22:05 |
| 18215 | HOMEKART double-ply mink blanket, 4.5 kg, 220 × 230 cm, Royal Blue | `B0HFJY2K36` | ₹2,139 | ₹4,999 (57%) | SB Loots 22:26; 3% clip coupon also on the PDP |
| 18216 | Adidas Men's Elate M running shoes, Grey (UK 8 checked) | `B08FZTWV39` | ₹1,367 | ₹3,599 (62%) | CoolzTricks `amzn.to/49xbuUI` |
| 18217 | boAt Aavante Bar Prime DA750 Dolby Atmos 750 W soundbar with subwoofer and dual rear satellites | Flipkart `ACCHP3TKUKTHNQZF` | ₹13,999 | ₹47,990 (71%) | SB Loots 21:44 `fktr.in/QKjD0dl` |

- **Verify:** Amazon in the logged-in Playwright tab: `.a-price-whole` in `#corePriceDisplay`, `.basisPrice` MRP, `#availability`, add to cart present. boAt via Flipkart ld+json `Product.offers` (₹13,999, InStock) in a Playwright tab; MRP from page text. Flipkart's "Buy at ₹13,299" depends on offers; the copy mentions checkout offers without a ₹ value.
- **SB Loots "BUY" posts carry no price** (the number in the post is the view count), so every price is PDP truth.
- **Coupons:** the copy mentions the small clip coupon without a ₹ figure.
- **Affiliate:** Amazon `/dp/<ASIN>?tag=ashoksachdev-21`; Flipkart `/p/itmbc32149515dab?pid=ACCHP3TKUKTHNQZF&affid=djhackraj`.
- **Dedup:** checked right before the push against `productId`, `affiliateUrl` containing the ID, and slug containing the lowercase ID: 0 hits for all 7.
- **Image:** Amazon `#landingImage` `data-old-hires` on `m.media-amazon.com`; Flipkart `rukmini1.flixcart.com`. Dry run HEAD 200 for all 7.
- **Copy:** PDP title and bullet facts only. ₹ guard passed (script-enforced). Ids read back from the DB (the bulk response returns null ids).

## Repriced (1)

| # | Deal | Was | Now |
|---|---|---|---|
| 7671 | Dabur Almond Hair Oil 580 ml (290 ml × 2) (`B0B2918K5R`) | ₹199 / no MRP | ₹259 / ₹460 (44% off) |

- Reposted in a channel; the PDP shows ₹259. Title and description updated; `PriceHistory` row written. Slug and affiliate URL unchanged.

## Repost re-verified (no change)

| # | Deal | PDP / DB |
|---|---|---|
| 17139 | Saffola Honey (`B08B44K4YS`) | ₹202 / ₹499, already correct |

## Rejected / skipped

| Candidate | Reason |
|---|---|
| SB Loots Symbol Clothing "Upto 90% OFF" | Range post |
| SB Loots "Earbuds & Smartwatch ₹99" | Promo ad |
| Dealzone Milton | Range post |
| Dealdost, Rogerkart | Loot |
| Hidden Loot | Paytm recharge |
| IndiaFreeStuff Tips | Zepto |
| INDIAN CHEAP DEALS RR geyser | Unchanged |
| OMG LOOTDEALS | Credit card, not a product |
| ONLINE SHOPPING DEALS Morisons | Already #18191 |
| NonStopDeals, Loot Deals 24x7, Deal Dibba | Inactive |
| RichDeals | Our own channel |

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile, then recent history in the active groups (SB Loots history read back to 21:27 to catch posts the 12-01v sidebar-only read missed). Playwright was healthy, so the `t.me/s/` fallback was not needed.

`data/tg-multi-seen.json`: 6,343 → 6,351 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (8 slugs): **HTTP 200, 11 urls** |
| Sitemap | ISR, at most 30 min stale. These deals are outside the top-100 index set, so noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,594 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18217 (this tick); cursor 18210. External cron picks up #18211–#18217 next runs | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- IFS redirector dead in ingest 12-01k (1 of 1 probe). The thumb-id fallback covers Amazon only; Flipkart cards are lost while it is down.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry. Watch.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
