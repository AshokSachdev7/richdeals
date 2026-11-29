# DESIDIME-INGEST tick: 2026-11-30a (about 00:30 IST)

**Result:** **7 new deals pushed LIVE** (#17935 to #17941, all Amazon). **3 LIVE duplicates repriced** (#4351 Lakme face wash, #1530 Dove body wash 1L, #17687 Olay Retinol 24). **1 duplicate set EXPIRED** (#17911 Dollar Bigboss brief, now unavailable). 1 fresh candidate was rejected for price drift. IndexNow returned **HTTP 200 for 14 URLs**.

## Stage 1

`node --env-file=.env scripts/ingest-desidime.mjs` (cards only, no per-deal pages).

| Step | Count | Note |
|---|---|---|
| Cards discovered | 34 | `/new` + homepage |
| Dropped (JUNK / GROCERY / other) | 15 | |
| Product-resolved | 17 | |
| Already in DB | 6 | Re-verified below |
| In 24h reject window | 2 | B0FC2NZ8PC RR fan, Instamart Lava Bold N2 |
| Fresh | 9 | 8 Amazon + 1 Swiggy "Events" page |
| Dropped at resolve | 2 | Amazon FunZone `/b?node=` category page; Flipkart mystery-box test page |

Legacy dedup (by `productId` case-insensitive, slug suffix and `affiliateUrl` contains) found no null-pid rows for any fresh pid.

## Pushed

`POST /admin/deals/bulk` returned 201 with `count: 7`, all `created: true`.

- **Prices:** read in the logged-in Playwright tab (`#corePriceDisplay .a-price-whole`, `.basisPrice`, `#availability` + `#add-to-cart-button`, scripts stripped, no captcha).
- **Copy:** all original, dated "checked on Amazon.in on 30 November 2026", and passed the ₹ guard.
- **Images:** all 7 `m.media-amazon.com` images returned HEAD 200. The Tommy Hilfiger wallet has no hiRes, so its image came from `data-a-dynamic-image`.
- **Prod:** all 7 slugs return 200.

| id | pid | Store | Item | Price | MRP | Off |
|---|---|---|---|---|---|---|
| 17935 | B0FD9R92Q7 | Amazon | Skechers men's bamboo ankle socks, pack of 3 | ₹419 | ₹699 | 40% |
| 17936 | B01N7RUZ49 | Amazon | Nintendo Switch AC adapter | ₹1,460 | ₹3,999 | 63% |
| 17937 | B0DCNLS913 | Amazon | Casio G-Shock GR-B300-1A4DR Bluetooth watch | ₹13,797 | ₹22,995 | 40% |
| 17938 | B0FDLD34V5 | Amazon | Bose SoundLink Micro (2nd Gen) | ₹9,900 | ₹15,900 | 38% |
| 17939 | B0GPFV4SJB | Amazon | Tommy Hilfiger Gistel leather coin wallet, tan | ₹1,399 | ₹3,499 | 60% |
| 17940 | B0H6BVNKLF | Amazon | Himalaya Total Care baby pants XL, 112 count | ₹973 | ₹2,398 | 59% |
| 17941 | B0FKH56184 | Amazon | Dove Hydration Boost serum body wash 300 ml | ₹199 | ₹560 | 64% |

The Skechers PDP showed "Only 1 left"; the wallet is a limited-time deal.

## LIVE duplicates checked

| Row | Item | DB | PDP | Action |
|---|---|---|---|---|
| #4351 | Lakme Blush & Glow gel face wash, 150g | ₹166 / null MRP | ₹186 / ₹515 | **Repriced**, now 64% off. Also fills the missing MRP |
| #1530 | Dove Lavender & Chamomile body wash, 1L | ₹550 / ₹849 | ₹470 / ₹849 | **Repriced**, now 45% off |
| #17687 | Olay Regenerist Retinol 24 night cream | ₹624 / ₹1,999 | ₹1,450 / ₹1,999 | **Repriced**, now 27% off. The ₹624 deal has ended |
| #17911 | Dollar Bigboss men's brief | ₹277 | "Currently unavailable", no add-to-cart | **Set EXPIRED**. The page stays live with the expired banner |
| #17930 | Fastrack watch | ₹2,064 | ₹2,064 | Unchanged |
| #17913 | NIRLON cooker | ₹2,419 | ₹2,419 | Unchanged |

The 3 reprices were made with `prisma.update` (price, mrp, discountPct, title and description, all re-dated and ₹-guarded) plus a PriceHistory row each.

## Rejects and skips

| pid | Item | Reason |
|---|---|---|
| B0B2RTC5CT | Bepure B1 air purifier | Drift: card ₹3,150, PDP ₹3,499. Logged to `dd-rejected` |
| 87c5433a211b | Swiggy "Events" Daawat page | Skipped: no ld+json, not a store product (grocery game) |

## Freshness

- **IndexNow:** `indexnow-ping.mjs` was run with 11 slugs (7 new + 3 repriced + 1 expired). Slug mode adds 3 hub and sitemap URLs. **HTTP 200, 14 URLs.**
- **Sitemap:** the deals child is the top-100 pinned set, so nothing changes.
- **llms.txt:** generated on each request from `getDeals()`.

## CEO audit (about 00:35 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.16s, `/offers` 0.11s, `/blog` 0.55s, `/sitemap.xml` 0.06s, `/feed.xml` 0.08s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,321 / 0 / 0 / 0 | OK (+7 pushed, −1 expired) |
| Newest deal / broadcast cursor | #17941 / 17934 | The cursor is 7 behind because these deals were just pushed. The external broadcast cron catches up on its next run |
| Posts on 11-30 (IST) | 0 / 515 total | Not rot: the IST day is about 35 minutes old. CONTENT-SEO fires at 00:39 IST |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots (falls due today, 11-30). #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead (0/103 in ingest 11-29l) | Carried |
