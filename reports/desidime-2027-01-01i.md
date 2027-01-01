# DesiDime ingest, 1 Jan 2027 (i), 16:32 IST

**2 new deals live, 6 rejected.** Pushed 16:42 IST.

33 cards discovered, 9 resolved to a product, 1 already in the DB (Streax, B0H33KZKK4), 8 fresh. Amazon prices and stock were read from Amazon's mobile product page over HTTP, not in the logged-in browser tab.

## Published

| # | Deal | Store | Price | MRP |
|---|---|---|---|---|
| #21014 | Home Centre Corsica Ezra Queen Bedsheet Set, 144TC Cotton | Amazon | 1199 | 1999 |
| #21015 | Staedtler Triplus Fineliner 334-4 Pen, Orange, Pack of 10 | Amazon | 534 | 1100 |

## Rejected

- B0HYD4G7CD posters: no price or buy button on the page (card ₹29).
- B0H6PNKGCX peg puzzle: live ₹233, card ₹62.
- B082Z53YP6 Kobo loop band: no readable price (card ₹81).
- B0BX957J3P Milton casserole set: live ₹899, card ₹450.
- B0GKH4HQBY CG cooler: no buy box.
- PhonePe gift card on Maximize: gift card, not a product.

A Treo "Min 70% off" search page was also dropped.

## Checks

- Live page verified 2/2.
- IndexNow HTTP 200 (5 URLs), Bing HTTP 200 (2 URLs).
- CEO audit (16:51, shared with sitemon p): all seven endpoints returned 200 (slowest 0.66 s). Live 20,042, expired 823, pending 0, null price 0, null image 0. Posts today 3, none without cover or SEO fields. Broadcast cursor 20994 against newest deal 21015, advancing. C: 41 GB free. Unpushed commits 0. Crons 11 of 11.
