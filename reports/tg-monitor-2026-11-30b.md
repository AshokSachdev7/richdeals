# TELEGRAM-DEAL-MONITOR tick: 2026-11-30b (about 01:46 IST)

**Result:** **1 new deal pushed live** (#17944, Sony ULT Field 1). Price verified on the Amazon PDP. IndexNow returned **HTTP 200** (4 URLs).

## Sources

- Playwright profile `richDeals`. One `browser_evaluate` over `.chat-list .ListItem.Chat` read the newest post from every group in the sidebar.
- Compared against tg-monitor 11-30a. Only **Dealzone** had a post that was not already handled. SB Loots, Rogerkart, CoolzTricks, Dealdost, ONLINE SHOPPING DEALS and INDIAN CHEAP DEALS showed the same posts as 11-30a, and RichDeals is our own channel (#17943).
- The other groups were quiet (newest posts from Sun or earlier, or not deals).

## Checked

| Post | Resolved | PDP | Action |
|---|---|---|---|
| Dealzone: "Sony Speaker 30W5 at 6900, Apply Coupon" | `link.amazon/B0cFVZQJ3` → `/dp/B0CXL4FQBK` (the shortlink code is not the ASIN) | ₹7,900 / M.R.P. ₹16,990 (54% off). In stock, add-to-cart present. "Apply ₹1000 coupon" shown, so the channel's ₹6,900 is the price after the coupon | **New #17944** |

- **Dedup:** not in `tg-multi-seen.json` (6,083 entries). Prisma found no match on productId, slug suffix or affiliateUrl.
- **Push:** `/admin/deals/bulk` returned 201 with `count:1`, `created:true`, so the slug was not rewritten. Price, title and description all say ₹7,900, the price on the PDP. The ₹1,000 coupon and the ₹6,900 effective price are in `couponNote` only, so the schema price and the visible copy agree.
- **Image:** `m.media-amazon.com/images/I/81Tw+kmH9RL` (landing colour Black). A HEAD request returned 200.
- **Affiliate link:** `amazon.in/dp/B0CXL4FQBK?tag=ashoksachdev-21`. The source tag `glitzdeal05-21` was stripped.
- **Prod:** `/sony-ult-field-1-wireless-30w-bluetooth-speaker-b0cxl4fqbk` returns 200.

## Seen list

`data/tg-multi-seen.json` went from 6,083 to 6,084 entries. It is not committed.

## Freshness

- **IndexNow:** `indexnow-ping.mjs sony-ult-field-1-wireless-30w-bluetooth-speaker-b0cxl4fqbk` returned **HTTP 200** for 4 URLs (the slug plus `/`, `/offers` and `/sitemap.xml`).
- **Sitemap:** the deals child is top-100 only, by design.
- **llms.txt:** generated on each request.

## CEO audit (about 01:46 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.25s, `/offers` 0.09s, `/blog` 0.69s, `/sitemap.xml` 0.23s, `/feed.xml` 0.08s, `/api/deals` 0.13s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,324 / 470 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17944 (0 min old) / 17943 | OK. The external broadcast cron picks up the 1 new row |
| Posts | coverless 0 / 1 on 11-30 (IST) | OK. The 06:39 CONTENT-SEO tick covers the second post |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots (due 11-30). #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead | Carried |
