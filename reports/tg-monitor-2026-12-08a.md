# TG monitor 2026-12-08a (~00:00 IST; the tick started 23:57 on 12-07)

**Result: 2 new deals pushed LIVE (#18554–#18555, bulk count 2) and 1 refreshed. IndexNow returned HTTP 200 for 5 urls.**

Both were checked against the DB before the push (0 hits).

| Group / time | Deal | Store | Price / MRP | How it was verified |
|---|---|---|---|---|
| SB Loots 23:53 (myntr.it/h0d5Rm0) | Timex Marlin 21mm silver dial men's watch TWEG26703 (34635515) | Myntra → InRDeals | ₹9,446 / ₹13,495 (30%), **₹7,556 with TIME2SAVE** | Rendered PDP: `.pdp-price` ₹9,446, coupon and "Best Price Rs. 7556" both shown on the page. Saved as `couponCode` + `couponNote` |
| SB Loots 23:53 (myntr.it/tLk6Psk) | Timex Marlin TWEG26704, steel bracelet (34635317) | Myntra → InRDeals | ₹10,146 / ₹14,495 (30%), **₹8,116 with TIME2SAVE** | Same method |

- The channel's figures (₹7,589 and ₹8,149) are older coupon prices.
- The channel called the dial "Panda". Myntra lists it as "Silver Dial", so the unverified word was removed from the title and copy after the push.

## Refreshed

- **#17821 BSB HOME mink single blanket (B0FPB4H5JH), CoolzTricks "449":** PDP ₹449 / −55%, add-to-cart present, matching the DB. PriceHistory row written.

## Skipped

- Dealzone "Pantene min 50% off": category post.

All handled links are now in `tg-multi-seen.json` (6,585 entries).

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints | 6/6 200 |
| LIVE / PENDING / EXPIRED | 17,921 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Newest deal | #18555, 0 min |
| Posts | 531, 0 coverless, 0 without SEO fields. **12-07 closed at 3. 12-08 IST = 0 so far**; it is 00:00 and the CONTENT-SEO tick is due at about 00:30 |
| tg-broadcast cursor | 18553 against DB max 18555. The external cron catches up on its own |
| Unpushed commits | 0 before this report |
