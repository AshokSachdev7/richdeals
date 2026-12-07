# TG monitor 2026-12-07p (~16:05 IST)

**Result: 5 new deals pushed LIVE (bulk count 1+1+3) and 2 repriced. IndexNow returned HTTP 200 on all three pings (6, 4 and 6 urls).** This is the first full tick after `/clear`. It cleared the backlog left by the deferred ticks k–o.

## Pushed (every price read on the PDP)

| Deal | Store | Price / MRP | How it was verified |
|---|---|---|---|
| BIBA Rayon Printed Straight Kurta, Teal Blue (B0DWX57D2H) | Amazon | ₹403 / ₹1,299 (69%) | Logged-in tab: `.a-price-whole` 403, `#availability` In stock, add-to-cart present |
| American Tourister Daybreak 25L backpack (BKPH2PEQ84YJKBGZ) | Flipkart | ₹799 / ₹2,920 (73%) | Tab: ld+json 799 InStock. ₹759 needs a bank offer. The ₹499/₹879 figures on the page belong to ad cards |
| VEGA 3-in-1 dryer + straightener VGGP-10 (20678588) | Myntra → InRDeals | ₹1,847 / ₹3,299 (44%) | ld+json 1847 InStock. The channel said ₹1,946 |
| Portronics Luxcell Magclick 10K (32514825) | Myntra → InRDeals | ₹1,529 / ₹2,999 (49%) | `discountedPrice` 1529, `available:true`. The channel said ₹1,664 |
| Fashion Victim women's sneakers, cream (702657680) | AJIO → Cuelinks | ₹800 / ₹2,499 (68%) | Tab: ld+json 800 LimitedAvailability, sizes 3–8 selectable |

## Repriced (reposted deals already LIVE; the price had moved)

- `oneplus-bullets-wireless-z3-neckband-34808133`: ₹1,699 → **₹1,799** (Myntra ld+json). PriceHistory row written.
- `oneplus-nord-buds-3r-bluetooth-earbuds`: ₹1,799 → **₹1,849** (discountedPrice, available). PriceHistory row written, and the "₹1,799" in the title changed to ₹1,849.
- The channels' coupon prices (₹1,373 with ONEPLUS25, ₹1,631 with ONEPLUS13) can't be verified, so they were not put in couponNote.

## Skipped

- Vivo T5x (Rogerkart, bilty.co → Vijay Sales): the post gives no deal price, and Vijay Sales' ld+json only carries an AggregateOffer of ₹27,999.
- Dealdost Anjeer 1kg/500g: grocery. RR Geyser (B0gERU1zc) and Caprese fkrt.it: already seen.
- Category, loot and card posts: Dealzone Ajio clothing, Hidden Loot Scapia, OMG roar.bank, Rogerkart sports-shoes hub.
- SB Loots amazn.lt/ToC7JDkN resolves to B0DZ219VL4 (Milton casserole), which is already LIVE.

All handled links are now in `tg-multi-seen.json` (6,532 entries).

## CEO audit

- DB: 17,858 LIVE / 484 EXPIRED / 0 PENDING_REVIEW. 0 null-price and 0 null-image LIVE deals. Newest deal is #18492.
- Posts: 530, with 0 missing a cover and 0 missing SEO fields. IST posts per day: 12-03 2, 12-04 2, **12-05 0**, 12-06 3, 12-07 2. 12-05 broke the blog rule. That day is past and can't be backfilled honestly; today meets the rule.
- Prod `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` and the new BIBA page all return 200.
- Broadcast cursor is 18487 against DB max 18492. The external cron catches up on its own, so this is not rot.
- 0 unpushed commits. CronList has all 9 session crons (the 8 on the roster plus desidime).
