# Telegram deal monitor, 27 December 2026 (q), about 16:05 IST

1 new deal live, 1 existing deal repriced, 2 reposts already live at the right price.

## New posts checked

| Item | Result |
|---|---|
| Sonata Poze women's watch SP80075KL03W (Myntra 28207606) | New, #19773, ₹573, M.R.P. ₹1,195 (52% off), in stock |
| McCoy Tuff 888 750W mixer (B0D9CYRZB7) | Already live as #13404, price moved, corrected below |
| Milton insulated lunch bag (B0F5BGBQVG) | Already live as #18979, ₹174 matches |
| Maybelline Tempting (B0CW395XQJ) | Already live as #19759, ₹314 matches |
| Water heater and room heater links, Beardo perfume, Roadster jackets | Rejected, search or category pages |
| Puma (Myntra) and Ajio links | Rejected as category offers from the post text; these links were not resolved |

## Existing deals corrected

- #13404 McCoy Tuff 888 mixer: ₹2,179 to ₹2,299 (70% to 68% off). Price history row added; title, description and steps updated.

## Verification

- Bulk push returned 201, count 1, created 1. Both pages passed the live check (2/2) on their normal URLs.
- Amazon control item B08CF3B7N1 read ₹171, as expected.
- IndexNow HTTP 200 for 5 URLs (2 deals and 3 standard paths). Bing HTTP 200 for the 2 deals.
- The first check and ping used a leftover slug file from the previous run, so 3 older deals were pinged again and the first Bing request contained a malformed URL. Both were repeated with the correct slugs; the figures above are from the repeat.

## Coverage

12 of 13 groups read. Deal Dibba is not in the Telegram sidebar.

## CEO audit (16:07 IST)

- Endpoints: /, /offers, /blog, /sitemap.xml, /feed.xml and /api/deals all return 200.
- Deals: 19,056 live, 567 expired, 0 pending. Live deals without a price or image: 0 and 0.
- Posts: 579, none without a cover or SEO fields. Per day, 24 to 27 December: 3, 2, 3, 3.
- Broadcast cursor 19772, newest deal 19773.
- Session crons: 11 of 11. Unpushed commits before this report: 0.

## Open

- #2901 Timex, #2564 Conscious Chemist and #4171 Wild Stone Edge: re-read on 28 December and expire them if still unavailable.
