# TELEGRAM-DEAL-MONITOR tick: 2026-11-29b (about 01:46 IST)

**Result:** **0 new deals pushed.** The only new single-product post since 11-29a was a post-coupon price and was rejected. The spare cycle closed the carried item: **#17783 Aurelia tights (B0BRN9DP2P) was set to EXPIRED** after a rendered Amazon tab showed it as currently unavailable. IndexNow returned **HTTP 200** for 4 URLs (1 slug plus 3 hub URLs).

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (tab 0). Only CoolzTricks had a post not covered by 11-29a, so it was opened with a trusted sidebar click and read back. The `t.me/s` fallback was not needed.
- **No new posts since 11-29a:** SB Loots (last 00:29, Gear backpacks, already skipped), Dealzone (00:27, GAP, already skipped), Dealdost (23:57, Boldfit = #17845), ONLINE SHOPPING DEALS (21:39), Rogerkart (20:15), Hidden Loot (10:23), IFS Tips (Thu), OMG (Wed), INDIAN CHEAP DEALS (Oct 29), NonStopDeals (Oct 5). Loot Deals 24x7 and Deal Dibba are inactive.
- **Shortlinks:** the CoolzTricks `amzn.to/4kIb5Wv` link was resolved to `/dp/B09YYQRM39` before dedup. It carried another affiliate's tag (`al12m17-21`), which would have been replaced with ours.

## Pushed

None.

## Rejects and skips

| Group | Post | ASIN | PDP | Reason |
|---|---|---|---|---|
| CoolzTricks (01:01) | "Apply 500 coupon @ 137": Cocosutra RELAX sugar-free drinking chocolate, 200 g | B09YYQRM39 | ₹637, M.R.P. ₹650, in stock, add-to-cart present | ₹137 is the price after a ₹500 clip coupon. The sticker price is only 2% off, so there is no deal at the listed price |

- **Dedup before the PDP read:** 0 hits in the seen array and 0 in the DB (productId, slug suffix, affiliateUrl).

## LIVE deal expired

| id | Item | DB before | PDP (rendered tab) | Action |
|---|---|---|---|---|
| 17783 | Aurelia Women's High Rise Relaxed Fit Tights (B0BRN9DP2P) | LIVE, ₹205 | `#availability`: "Currently unavailable. We don't know when or if this item will be back in stock." No add-to-cart, no price | Status set to EXPIRED |

- **Why a rendered tab:** ingest 11-29a read a null price from the fetched HTML, which is normal for apparel PDPs, so the row was left alone until it could be checked in a rendered tab. This tick navigated tab 1 to the PDP and read it after render.
- **How:** `prisma.deal.update` (status only), guarded on `productId === 'B0BRN9DP2P'` and `status === 'LIVE'`.
- **Prod:** the page still returns 200 with the EXPIRED banner, its Offer availability reads `Discontinued`, and it carries `noindex`. It is out of the sitemap, as expected for expired deals.

## Freshness

- **IndexNow:** `indexnow-ping.mjs aurelia-womens-high-rise-relaxed-fit-tights-b0brn9dp2p` → **HTTP 200**, 4 URLs.
- **Sitemap:** the deals child is the top-100 pinned set, and #17783 is not in it.
- **llms.txt:** generated on each request from `getDeals()`, so the expired row drops out automatically.
- **Seen list:** B09YYQRM39 added, 5,960 entries.

## CEO audit (about 01:46 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.23s, `/offers` 0.09s, `/blog` 0.59s, `/sitemap.xml` 0.06s, `/feed.xml` 0.09s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,250 / 0 / 0 / 0 | OK. The drop of 1 from 17,251 is #17783 |
| Newest deal / broadcast cursor | #17857 / 17857 | OK. The external tg-broadcast run has caught up |
| Posts on 11-29 (IST) | 1 / 514 total / coverless 0 | OK, the next CONTENT-SEO run (about 06:39 IST) brings it to 2 |
| Unpushed commits | 0 before this report | OK |
| Still open | 11-26 IST had 0 posts (outage gap, history). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried. The #17783 item is closed |
