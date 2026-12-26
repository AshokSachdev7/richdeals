# SEO-GROWTH 2026-12-27b (03:49 IST) — slot B, CTR fix

## GSC finding (28 days, 11-27 → 12-24)

4 clicks and 242 impressions by page. **Only one page met the slot filter (at least 20 impressions, CTR under 1%): `/stores/flipkart`**, with 20 impressions, 0 clicks and average position 64.6. Its top queries are "flipkart offers today 99 off" (9 impressions, position 63.2) and "flipkart offers" (8, position 69.5).

At position 65 the zero clicks come from the ranking, not the title. Do not expect clicks from this edit alone.

## Page change: /stores/flipkart

| Field | Old | New |
|---|---|---|
| Title | Flipkart Offers Today — Deals & Coupons Live Now | Flipkart Offers Today: Is 99% Off Real? Live Deals (50 chars) |
| Description | "verified and updated daily…" | Says the price is checked when a deal is posted, and why 99% off is rare (158 chars) |
| Intro and FAQs | Did not mention 99% off or ₹99 | Intro answers the 99% question; two new FAQs (99% off, deals at ₹99 or less) |

Figures used, counted in our database on 2026-12-27: 775 live Flipkart deals, none at 95% off or more, highest 94%, 531 at 50% or more, 19 at ₹99 or less. These are our stored prices, not re-checked on Flipkart today. The page text carries the date.

Removed claims our process does not support: prices "refreshed through the day", "verified daily", and deals "ranked by verified discount" (the page sorts newest first).

## Not changed

- Pressure-cooker post (14 impressions, position 1.0) and thermal post (6, position 2.3): below the 20 threshold, and their titles changed on 12-24. GSC data ends 12-24, so the effect is not visible yet.
- `/freebies` (12 impressions, position 62.7): below the threshold.
- Deal pages with 20+ impressions and no clicks over 90 days: every one of them is under 20 in the last 28 days.

## Ship

- Commit 02070793, deployed (api 200). Bare URL checked: new title, description and FAQ live. `/`, `/offers`, `/blog`, `/sitemap.xml`, `/stores/amazon` all 200.
- IndexNow: HTTP 200 for 1 URL.

## Open

- The same unsupported freshness and ranking claims remain in the Amazon, Myntra and JioMart hub copy, in the shared store FAQ ("current live ones, not cached figures") and in the "Verified daily" badge on every store page, Flipkart included. Fix in the next code-change tick.
- The dated Flipkart figures need a recount about once a month.
