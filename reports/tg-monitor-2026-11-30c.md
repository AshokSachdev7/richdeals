# TELEGRAM-DEAL-MONITOR tick: 2026-11-30c (about 02:48 IST)

**Result:** **4 new deals pushed live** (#17951–17954: Cotton Camisole, TCL 32" V5C QLED, TCL 43" T6D QLED, VLCC Gold Facial Kit). Each price was verified on the Amazon PDP. `/admin/deals/bulk` returned 201 with `count:4`, all `created:true`. IndexNow returned **HTTP 200** (7 URLs).

## Sources

- Playwright profile `richDeals`. One `browser_evaluate` over `.chat-list .ListItem.Chat` read the newest post from every group in the sidebar.
- Only **SB Loots** had new posts. Its 02:34 post is a promo, not a deal. To read the newest window (12:02–12:40 AM), `.MessageList` was scrolled to the bottom. The first read had shown old posts from 8–9:30 PM.
- The other groups had nothing new since 11-30b, or were quiet. RichDeals is our own channel.

## Checked

| Post (shortlink) | Resolved | PDP | Action |
|---|---|---|---|
| c2gQY094 | `/dp/B0HM3R3T91` | ₹79 / M.R.P. ₹199 (60% off). In stock, add-to-cart present | **New #17951** |
| 5EpzT9uX TCL 32" "₹14,990" | `/dp/B0DZHNQJQW` | ₹18,990 / M.R.P. ₹22,990 (17% off). In stock. The channel's ₹14,990 is the price after the ₹2,500 coupon and the ICICI/SBI card offers | **New #17952** |
| NeNc4Khn TCL 43" "₹30,865" | `/dp/B0GVK5Q87C` | ₹34,990 / M.R.P. ₹48,990 (29% off). In stock. The channel price assumes a coupon and an ICICI offer. The PDP showed no coupon | **New #17953** |
| I2vm7X3d | `/dp/B006LXBTMI` | ₹187 / M.R.P. ₹399 (53% off). In stock | **New #17954** |
| 3hLA8F9F | `/dp/B0BSR2YV4X` | Same price as the DB, ₹698 | Already in DB (#1388) |
| 06aRif1p | `/dp/B0C33FLXJJ` | Same price as the DB, ₹1,481 | Already in DB (#12976) |
| 6ADz4MuL | `/dp/B0BSV42486` | Same price as the DB, ₹2,799 | Already in DB (#13507) |
| P51SZx4G | `/dp/B0H1WXV25D` | Same price as the DB, ₹1,299 | Already in DB (#5249) |
| biUCWm6x | `/dp/B0FNM7XWFD` | Same price as the DB, ₹2,812 | Already in DB (#2569) |
| il57nho8 Woodland boot | `/dp/B0G8JJCGFH` | Size-variant parent. No price and no add-to-cart, even with `?th=1&psc=1` | Skip: can't be verified |
| zBI3zFaf Saree Cover Organizer | `/dp/B0GS3SL16B` | ₹179 / M.R.P. ₹192 (7% off) | Skip: not a deal |
| asjWQlXW, Fy6KpzyG, YL42D4UQ | `/s?` searches (Woodland, Wrogn, Street Wear) | n/a | Skip: search pages |

The category posts and "upto X%" brand posts were skipped, along with a multi-link body wash post and myntr.it posts.

## Notes

- **Dedup:** none of the 4 new ASINs was in `tg-multi-seen.json`. Prisma found no match on productId (case-insensitive), slug suffix or `affiliateUrl contains`.
- **Push:** every row was `created:true`, so no slug was rewritten. The price, title, description and how-to steps all quote the PDP price and the M.R.P. (the ₹ guard passed). The TCL 32" coupon and bank offers are in `couponNote` only, so the schema price and the visible copy agree.
- **Images:** all 4 are `m.media-amazon.com` `_SL1500_` landing images, and each returned 200 on a HEAD request.
- **Affiliate links:** `amazon.in/dp/<ASIN>?tag=ashoksachdev-21`, with the source tag `bhavesh015-21` stripped.
- **Prod:** all 4 deal pages return 200.

## Seen list

`data/tg-multi-seen.json` went from 6,084 to 6,101 entries (6 ASINs and 11 codes). It is not committed.

## Freshness

- **IndexNow:** `indexnow-ping.mjs <4 slugs>` returned **HTTP 200** for 7 URLs (the 4 slugs plus `/`, `/offers` and `/sitemap.xml`).
- **Sitemap:** the deals child is top-100 only, by design.
- **llms.txt:** generated on each request.

## CEO audit (about 02:48 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.16s, `/offers` 0.09s, `/blog` 0.46s, `/sitemap.xml` 0.06s, `/feed.xml` 0.09s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,334 / 470 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17954 (0 min old) / 17944 at the last read | OK. The external broadcast cron picks up the new rows |
| Posts | 516 total, 0 coverless, 0 SEO-less, 1 on 11-30 (IST) | OK. The 06:39 CONTENT-SEO tick covers the second post |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots (due 11-30). #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead | Carried |
