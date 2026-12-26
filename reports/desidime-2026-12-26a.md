# DesiDime ingest 2026-12-26a (18:33 IST)

Sweep: 34 cards, 17 junk/grocery dropped, 14 resolved, 5 already in DB, 9 fresh.
Result: **6 live, 2 repriced, 3 rejected**. IndexNow HTTP 200 (8 deal slugs + 3 default URLs).

## Pushed live (price read in the browser)
| Deal | Price | MRP | Store |
|---|---|---|---|
| Boldfit DripBloc sneakers | 649 | hidden (86% off claim) | Amazon |
| Bata fisherman sandal, brown | 739 | 1,499 | Amazon |
| Portronics Toad 7 mouse | 456 | 1,499 | Amazon |
| Duracell Ultra 9V | 240 | 499 | Flipkart |
| Crompton Ameo 750 W mixer, 4 jars | 3,012 | 8,990 | Flipkart |
| Sharp FP-S40M-W air purifier | 8,499 | 27,490 | Flipkart |

DesiDime listed Crompton at 2,861 and Sharp at 5,903. Those are after bank offers
(Flipkart itself showed 2,861 and a lowest of 6,584), so we publish the price everyone pays
and mention the card offers in the coupon note.

## Repriced (with PriceHistory row)
- 2209 Vaseline Cocoa Glow 600 ml: 362 -> 374
- 19341 Havells Epic Storm fan: 3,431 -> 3,790 (613 coupon, about 3,177)

Reposts re-read, no change: ATTRO lunch box 143, iPhone 16 128 GB 71,999, atomberg Razon 4,149,
USHA Aquerra 25L 11,099. DesiDime's lower prices for the last three were not the listed price.

## Rejected
- Digihaat USB hub: price could not be verified (no product data on the page)
- Ajio Bersache formal shoes: only UK 7 left out of 5 sizes
- Myntra Hindflame cooktop: out of stock

Dropped by the script: Apostle Peter canvas (resolved to a store home page), Ferrero Rocher (link did not resolve, retries next sweep).

## CEO audit
7 endpoints 200, www 301. LIVE 18,822, EXPIRED 503, PENDING 0, null price/image 0, max id 19475.
Posts 575, today 2, coverless/seo-less 0. Broadcast cursor 19451 (24 behind). DB tunnel Running,
C: 42 GB free, session crons 11/11. All 8 touched pages: 200, schema price matches.
