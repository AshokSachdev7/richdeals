# TG monitor 2026-12-06h (~21:00 IST)

New posts since 12-06g:

- **SB Loots:** 08:52 PM, 1 BUY link. The Bata footwear post is a category link and was skipped.
- **Dealdost:** Boldfit puffer jacket.
- **CoolzTricks:** IFB 331L fridge.
- **Dealzone:** Prestige 3-cooker combo.

MRPs follow the new rule ([[amazon-mrp-buybox-strike]]): the buy-box strike, cross-checked against Amazon's `.savingsPercentage`.

## New LIVE: 3 (#18465 to #18467)

| Store | Item | Price | MRP (strike / savings%) | Off |
|---|---|---|---|---|
| Amazon | Boldfit women's hooded puffer jacket (B0DK3MXSJP) | ₹1,234 | ₹3,499 / 65% | 65% |
| Amazon | IFB 331L 3-star 12-in-1 convertible inverter fridge (B0GWQ68TKF) | ₹39,990 | ₹57,600 / 31% | 31% |
| Flipkart | Prestige Popular outer-lid induction cooker combo, 5 L, 3 L, 2 L (PRCFQ4KPVGE4GFZ4) | ₹4,295 | ₹7,245 | 41% |

- **IFB fridge:** the post's "₹33,865" needs a ₹2,000 coupon plus an SBI card offer. It was published at the verified ₹39,990, with only a general mention of bank offers and no unverified coupon figure.
- **Prestige combo:** the post said ₹3,299. The live ld+json and the visible price are ₹4,295 ("Buy at ₹4,080" only with an offer). It was published at ₹4,295.
- The bulk push answered 201 with count 3. All rows are LIVE.

## Skipped

- **Baidyanath honey 800g × 2 (B0DTY54YD4):** grocery.

## Fixed: #14284 Nilkamal SLEEP Lite queen mattress (top-100 pin) set to EXPIRED

This was carried over from sitemon 12-06f. The rendered PDP in the logged-in tab reads "Currently unavailable. We don't know when or if this item will be back in stock." `#outOfStock` is present and there is no add-to-cart, so this is a real out-of-stock, not the twister false positive.

The page stays live with the EXPIRED banner, Offer `Discontinued` and noindex. The clickCount fill takes its slot (top-100 pvu 98/100 after the swap). Re-pin from GSC about 12-27.

## Freshness and audit

- IndexNow: **HTTP 200** (6 URLs for the new deals, 4 for the expiry).
- Seen list: 4 ids added, 6,498 total.

| Check | Value |
|---|---|
| Prod 6 endpoints plus the new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,834 / 0 / 483 |
| LIVE null price / null image | 0 / 0 |
| Top-100 pvu | 98/100 |
| Broadcast cursor vs DB max | 18467 / 18467 |
| Unpushed commits | 0 before this report |
