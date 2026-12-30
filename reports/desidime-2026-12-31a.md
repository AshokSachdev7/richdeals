# DesiDime ingest, 31 Dec 2026 (a)

Covers the DesiDime prompts of about 02:29 and 04:29 IST. **7 new deals live** (#20657 to #20663, pushed 04:38, HTTP 201), pages 7 of 7 OK. One of them, #20661, was found on Telegram.

## Sweeps

| Sweep (IST) | Discovered | Product-resolved | Already in DB | Rejected <24h | Fresh |
|---|---|---|---|---|---|
| 02:33 | 30 | 12 | 3 | 0 | 9 |
| 04:31 | 32 | 12 | 3 | 2 | 7 |

All 7 fresh cards of the second sweep were already covered by the 04:31 page reads.

## Published

Prices and stock read on the product pages in the browser at 04:31 IST.

| # | Title | Store | Price | MRP |
|---|---|---|---|---|
| #20657 | Glen 1.5 L Multipurpose Electric Kettle with Steamer and Egg Boiler | Amazon | 1299 | 2995 |
| #20658 | Larah by Borosil 200 ml Opalware Kulhad Cups, Set of 6 | Amazon | 309 | 810 |
| #20659 | Lifelong 430 ml Glass Mug with Lid and Spoon | Amazon | 299 | 599 |
| #20660 | Milton Orchid 1000 Insulated Casserole, Pink | Amazon | 215 | 370 |
| #20661 | CELLO Bello 300 ml Rock Glasses, Set of 6 | Amazon | 322 | 679 |
| #20662 | Mivi Fort H750 750 W 5.1 Channel Soundbar | Flipkart | 6999 | - |
| #20663 | Mivi Fort Sonic 800 5.1 Channel Soundbar with Dolby Audio | Flipkart | 7499 | - |

Card and page prices differed on four rows; the page price was used: Lifelong mug (card 217, page 299), Milton Orchid (card 173, page 215), Mivi Fort H750 (card 6,299, page 6,999), Mivi Fort Sonic 800 (card 6,749, page 7,499). The two Mivi card prices look like after-offer prices.

## Not published

- B0CV13XVPJ Crompton chimney: "Currently unavailable".
- B0H9PJ1RML BeanHouse bean bag cover: "Only 2 left in stock".
- B0H72CHRWK Careflection controller: the page read came back empty, so price and stock are not verified. Not re-read.

## Pings

IndexNow HTTP 200 (10 URLs), Bing HTTP 200 (7 URLs), 04:42 IST.

## CEO audit (read 03:51 IST 31 Dec, before this batch)

- Endpoints `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- Deals: LIVE 19,695, EXPIRED 811, PENDING_REVIEW 0, null price 0, null image 0.
- Posts on 31 Dec: 1 (target 2-3, next CONTENT-SEO tick 06:39). Coverless 0, SEO-less 0.
- Broadcast cursor 20656 = DB max at that time. Unpushed commits 0. C: 41 GB free. Crons 11/11 (04:13).

No code change, no deploy.
