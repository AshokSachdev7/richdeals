# TELEGRAM-DEAL-MONITOR tick: 2026-11-28x (about 23:50 IST)

**Result:** **5 new deals went LIVE** (#17838–#17842, all Amazon). **2 stale LIVE duplicates were repriced** (#17139 Saffola Honey Active 1 kg, ₹224 → ₹202; #10388 TIMEX 46 mm watch, ₹5,517 → ₹5,057), each with a PriceHistory row. 3 more duplicates were checked and left unchanged, and the category and loot posts were skipped. IndexNow returned **HTTP 200** for 10 URLs (7 slugs plus 3 hub URLs).

## Sources

- **Playwright, profile richDeals:** one evaluate call read the `web.telegram.org/a/` sidebar (tab 0). Groups with posts since 11-28w were opened with a trusted sidebar click: SB Loots, CoolzTricks, Dealzone and Dealdost. The `t.me/s` fallback was not needed.
- **SB Loots and Dealzone:** their message lists stalled on load. Scrolling `.MessageList` to `scrollHeight` with waits, then reading the `.Message` elements, fixed it.
- **Shortlinks:** all `amzn.to` / `amazn.lt` / `link.amazon` links were resolved to `/dp/ASIN` before dedup.

## Pushed

| id | Deal | Store | Price | MRP | Off |
|---|---|---|---|---|---|
| 17838 | Amodh by Kisah men's cotton festive woven-design kurta | Amazon | ₹399 | ₹2,499 | 84% |
| 17839 | INALSA air fryer oven 16 L, 1800 W, 12-in-1, rotisserie and convection | Amazon | ₹10,075 | ₹23,995 | 58% |
| 17840 | VFK by Xtrim adjustable skipping rope, black | Amazon | ₹89 | ₹599 | 85% |
| 17841 | DiSano fusilli pasta 1 kg, durum wheat semolina | Amazon | ₹125 | ₹270 | 54% |
| 17842 | Amazon Brand Symbol men's cotton solid long kurta | Amazon | ₹359 | ₹2,199 | 84% |

- **Amazon check:** in-tab fetch in the logged-in Playwright tab. `#corePriceDisplay .a-price-whole`, M.R.P. from the `#centerCol` text, stock from `#availability` plus `#add-to-cart-button`, image from `hiRes` keyed by `landingAsinColor`. All 5 were in stock with add-to-cart.
- **Post prices:** #17838, #17839, #17841 and #17842 matched the post price exactly. #17840 was posted as "BUY" with no price, so it was published at the PDP price.
- **#17838 colour conflict:** the PDP title says "Navy Blue", but `landingAsinColor` is Peach. The colour was left out of our title and the Peach-keyed image was used.
- **#17842:** the post called it "Solimo", but the PDP is the Symbol label. Published under the PDP name.
- **Images:** 5/5 returned 200 on HEAD.
- **Dedup:** the productId, slug suffix and affiliateUrl check found 0 hits for all 5 just before the push.
- **Push:** `201 count 5`, all 5 rows created LIVE. ₹ guard passed. Ids confirmed from the DB by productId.
- **Prod spot-check:** #17838 returns 200 and its Offer price reads 399.

## LIVE duplicates repriced

| id | Item | Old | New | MRP | Off | Source |
|---|---|---|---|---|---|---|
| 17139 | Saffola Honey Active 1 kg (B08B44K4YS) | ₹224 | ₹202 | ₹499 | 60% | CoolzTricks @202, SB Loots "BUY" |
| 10388 | TIMEX 46 mm white dial men's watch TWEG15219 (B07B99HLLJ) | ₹5,517 | ₹5,057 | ₹8,295 | 39% | Dealzone @5,057 |

- **How:** `prisma.deal.update` (price, mrp, discountPct, title, description, howTo) plus a `PriceHistory` row each. The ₹ guard passed. Slugs and images were unchanged. Old copy that was not re-checked this tick was dropped: #17139's per-100 g figure and Amazon Fresh note, and #10388's "read moments before" line.
- **Prod:** #17139's page returns 200 and its Offer price reads 202.

## Checked, left unchanged

| id | Item | Post | DB | PDP | Action |
|---|---|---|---|---|---|
| 17272 | Boldfit walking pad (B0HJZVN6ZP) | ₹7,999 | ₹9,499 | No price, no add-to-cart (currently unavailable) | Left as is |
| 16359 | Philips candle bulb (B0GHP9R3C9) | "Pack of 10 @399" | ₹108 | ₹108 (Pack of 1 variant) | No change, the link landed on the single bulb |
| 17813 | BSM bat (B0H2FWNG88) | — | — | — | Already pushed in 11-28v and in the seen list |

## Rejects and skips

| Group | Posts | Reason |
|---|---|---|
| SB Loots | Myntra Levi's/GAS, USPA on Ajio, Solimo clothing links | Category posts |
| SB Loots | Yogabar / Saffola oats | Already handled in 11-28w |
| CoolzTricks | Myntra posts | Category posts |
| Dealdost | Nykaa | Loot post |
| Dealzone | Libas (11:09), Amazon-brand clothing (08:11, 09:28) | Loot / category posts |

## Freshness

- **IndexNow:** `indexnow-ping.mjs` for the 5 new slugs and the 2 repriced slugs → **HTTP 200**, 10 URLs.
- **Sitemap:** the deals child is the top-100 pinned set, so new deals are `noindex` by design.
- **llms.txt:** generated on each request from `getDeals()`.
- **Seen list:** 6 ids added (Saffola was already there), 5,954 entries.

## CEO audit (about 23:50 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.19s, `/offers` 0.07s, `/blog` 0.54s, `/sitemap.xml` 0.06s, `/feed.xml` 0.09s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,236 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17842 / 17837 | Expected lag: the external tg-broadcast run picks up the 5 new rows |
| Posts on 11-28 (IST) | 2 / coverless 0 / seoless 0 | OK |
| Unpushed commits | 0 before this report | OK |
| Still open | 11-26 IST had 0 posts (outage gap, history). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
