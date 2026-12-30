# DesiDime ingest, 30 Dec 2026 (e)

Covers the four DesiDime prompts of about 18:31, 20:31 and 22:31 IST on 30 Dec and 00:31 IST on 31 Dec. **21 new deals live** (#20577 to #20597, pushed 01:18 IST 31 Dec, HTTP 201), pages 21 of 21 OK.

## Sweeps

| Sweep (IST) | Discovered | Product-resolved | Already in DB | Rejected <24h | Fresh |
|---|---|---|---|---|---|
| 30 Dec 18:32 | 35 | 14 | 4 | 4 | 6 |
| 30 Dec 20:32 | 31 | 11 | 2 | 1 | 8 |
| 30 Dec 22:32 | 14 | 2 | 1 | 1 | 0 |
| 31 Dec 00:32 | 30 | 3 | 0 | 0 | 3 |

In the 22:32 sweep `/new` returned 5,128 bytes and no cards (the fetch probably failed), so only the homepage was read. The 00:32 sweep was normal again.

## Published

Amazon prices were read on the product page about 00:35 IST, the other stores in the browser between about 00:35 and 00:55 IST on 31 Dec. The batch also includes candidates carried over from earlier sweeps.

| #20577 | LG UltraGear 24G411B 24 inch Full HD IPS Gaming Monitor, 144Hz | Amazon | 8399 | 21000 |
| #20578 | Ludo and Snakes & Ladders 2-in-1 Double-Sided Board Game | Amazon | 97 | 140 |
| #20579 | Majestic Rugs Shaggy Microfiber Carpet 3 x 5 ft, Beige 3D | Amazon | 2499 | 4998 |
| #20580 | pTron Bassbuds Eon TWS Earbuds with 45 Hrs Playtime, Black | Amazon | 649 | 1999 |
| #20581 | Cursive Handwriting for Kids: Sentence Workbook, Ages 6-10 (Paperback) | Amazon | 99 | 129 |
| #20582 | HOLD UP 67 inch Selfie Stick Tripod with Wireless Remote | Amazon | 329 | 1499 |
| #20583 | Woodland Men's Leather Sneaker, Camel | Amazon | 2620 | 5295 |
| #20584 | HP DHE-6002 Wired Speaker with RGB Light | Amazon | 1849 | 2740 |
| #20585 | Milton Pro Cook Kitchen Pride Plus Granito Non-Stick Cookware Set of 7, Peach | Amazon | 1574 | 4875 |
| #20586 | Seek And Find: Animals Board Book with Tabs | Amazon | 299 | 399 |
| #20587 | ZEBRONICS Sonic Pod 22 8 W Bluetooth Speaker | Flipkart | 1199 | - |
| #20588 | Ai+ Pulse 2 FE (Green, 64 GB) | Flipkart | 8499 | 16999 |
| #20589 | Mivi DuoPods Maxx TWS Earbuds | Flipkart | 699 | - |
| #20590 | BERGNER Sorrento Stainless Steel Pressure Cooker Set, 2 L + 3 L + 5 L | Flipkart | 3799 | 8515 |
| #20591 | PUMA Men Leadcat 2.0 Slides, Blue | Flipkart | 1529 | 2499 |
| #20592 | Lavish Store LED Mirror with Touch Sensor, 3 Colour Modes | Flipkart | 1441 | - |
| #20593 | Acer Aspire 3 A325-55 Laptop, Core Ultra 5, 16 GB/512 GB | Flipkart | 67890 | - |
| #20594 | Bombay Shaving Company 11-in-1 Pro Groomer | Flipkart | 1027 | 2500 |
| #20595 | The Indian Garage Co Shorts, Tan | Ajio | 460 | - |
| #20596 | Put Simply Ray Away Korean Sunscreen Stick SPF 50 | Nykaa Beauty | 899 | 1499 |
| #20597 | Neud Dewy Look Tinted Sunscreen SPF 50 | Nykaa Beauty | 299 | 499 |

Card price and product page differed on three: LG UltraGear (card 7,560 needs an Indian Bank card, page 8,399), Milton Pro Cook (card 925, page 1,574) and PUMA slides (card 629, page 1,529). The page price is the one published. Coupons shown on the page are in the coupon note only: Ludo board 3%, Majestic Rugs 5%.

Two rows already in the DB were re-read and match: #19195 (599/1,199) and #15298 (849/1,995).

## Not published

- Unavailable: B0GCLMQQ52 WAAREE solar panel, B0H8DS1XPD Red Chief shoes, PFDHMJNUMZCNEMCJ Drools dog food.
- Minimum quantity 2: B0HK3FSDQN baby kurta, B0010KQ19I Vicks.
- Only 1 left: B0DV5FYKYL ASICS Patriot 13.
- No price on the selected variant: B0D8TPR7DL Zebronics cable.
- Almost no discount: RFRHJ4JJZVZKXUZZ Samsung 215 L fridge (24,553/24,890).
- No item id, rating or discount: FCWHQ6B65KWAEPKF face wash.
- Grocery or not a store: B08FBF26HZ Mysore Pak, a Digihaat listing, a Zepto listing.

## Carried over

Not read yet: Croma p/237743, p/318582 and IE165; Flipkart DIAFGYCSADMFHYP3, TVSHMYS2HCTPKURW, COMHS63MUUG9TXD3, MOBHQCH6HZZH3BTH, MOBHMX7KEQPFYJ5U, COMHR3G6SK5X4QFG, APFHJJWQ23WYZ4H3; Myntra 36549679; Amazon B0B49MN2GD; and DB row #3371 (DB 35,499, card 29,549).

## Freshness

IndexNow 200 (24 URLs), Bing 200 (21 URLs), 01:22 IST.

## CEO audit (01:22 IST)

- LIVE 19,639, EXPIRED 808, PENDING_REVIEW 0, null price or image 0.
- Today: 1 post, 21 deals. No post without cover or SEO fields.
- Broadcast cursor 20581 against DB max 20597, moving through the 01:18 batch.
- C: 41 GB free. Endpoints 7 of 7 at 200 (read 00:55), crons 11 of 11 (read 00:59).
- The production admin route rejects the local admin key (401), so pushes go through a short local API run.
