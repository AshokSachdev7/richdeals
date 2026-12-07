# TG monitor 2026-12-07w (~23:00 IST)

**Result: 2 new deals pushed LIVE (#18552–#18553, bulk count 2). IndexNow returned HTTP 200 for 5 urls.**

Both were checked against the DB before the push (0 hits).

| Group / time | Deal | Store | Price / MRP | How it was verified |
|---|---|---|---|---|
| SB Loots 22:48 (fktr.in/Ib11Cg9) | Mivi Fort Sonic 400 5.1ch 400W soundbar (ACCHE36MGRSEDCXF) | Flipkart | ₹5,799 / ₹34,999 | In-tab ld+json 5799 InStock, 4.3★ from about 42k ratings. The title leaves out the "83% off" and the copy flags the inflated MRP |
| Dealdost 22:10 (fkrt.cc/zWYDR8m) | Boldfit BCM Rapid massage gun, 5 heads (MASHQMHDR4VGSZFN) | Flipkart | ₹849 / ₹1,249 (32%) | In-tab ld+json 849 InStock. ₹806 needs a bank offer |

- The Mivi card was in IFS 12-07k at ₹5,343, but only with an HDFC card. The non-bank price checked here is ₹5,799.
- **Skipped:** CoolzTricks "Puma sneakers upto 78%" and Dealzone Raymond / Park Avenue / Peter England suits and blazers. Both are category posts.

All handled links are now in `tg-multi-seen.json` (6,579 entries).

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints | 6/6 200 |
| LIVE / PENDING / EXPIRED | 17,919 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Newest deal | #18553, 0 min |
| Posts | 531, 0 coverless, 0 without SEO fields. 12-07 IST = 3 |
| tg-broadcast cursor | 18551 against DB max 18553. The external cron catches up on its own |
| Unpushed commits | 0 before this report |
