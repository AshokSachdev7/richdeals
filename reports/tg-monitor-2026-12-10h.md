# TG monitor 2026-12-10h (~08:00 IST)

**Result: 0 new deals; 1 live row repriced. IndexNow returned HTTP 200 for 4 urls.** The overnight drought broke at 07:39.

| Group / time | Post | Outcome |
|---|---|---|
| CoolzTricks 07:39 (fkrt.co/8JbBaI) | "₹295, apply ₹200 coupon at checkout" → Flipkart EXFGS3B6FGHCPYGC, RR VENTO AIR 100 mm exhaust fan | **Dedup hit on #2483** (LIVE at ₹999). In-tab render: ld+json ₹549, InStock, strike "57% 1,290 ₹549", plus a visible "Coupons ₹200 off". Repriced ₹999 → **₹549** / ₹1,290 (57%), with a PriceHistory row and a `couponNote` telling the buyer to apply the page coupon |

The channel's ₹295 stacks the ₹200 coupon with a further offer (the page also shows "Buy at ₹314"). The row carries the verified ₹549 sticker price, not the stacked effective price, per the channel-price-is-post-coupon rule.

**Guard caught a copy issue:** the first build said "₹200 coupon" in the description, and the ₹ guard rejected it, since every ₹ figure in the copy must be the price or the M.R.P. The coupon amount now sits in `couponNote` as plain text ("about 200 rupees off").

**Process note:** I built this as a new push first; the dedup query showed #2483 before anything was sent, so the build was discarded and the existing row updated instead. Nothing was double-created.

All other groups are unchanged since 02:33 and earlier. `tg-multi-seen.json` now has 6,679 entries.

## CEO audit

- 18,042 LIVE / 492 EXPIRED; 0 null price/image.
- 12-10 at 2 posts.
- Green per sitemon 12-10h.
- The repriced page returns 200.
