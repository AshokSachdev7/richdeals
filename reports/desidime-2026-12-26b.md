# DesiDime ingest 2026-12-26b (20:32 IST)

Sweep: 33 cards, 14 junk/other-store dropped, 18 resolved, 11 already in DB, 2 rejected <24h, 5 fresh.
Result: 3 live, 1 repriced, 2 rejected. IndexNow HTTP 200 for 7 URLs.

## Pushed live

| Deal | Price | MRP | Store |
|---|---|---|---|
| Street27 Astronaut Figurine Showpiece | ₹264 | ₹1,499 | Amazon |
| Duravolt 6 Amp Extension Board with Master Switch | ₹234 | ₹1,399 | Amazon |
| Pinacolada Women's Single-Breasted Blazer (Beige) | ₹650 | ₹4,999 | Ajio (Cuelinks) |

- Astronaut: DesiDime card said ₹254, page price is ₹264 plus a 2% coupon. Published ₹264, coupon in the note.
- Extension board: title says 4 m cable, feature list says 1.5 m. The page tells buyers to check.
- Blazer: only S and M in stock, stated on the page.

## Repriced

- 19404 ATTRO Super Dino lunch box: ₹143 -> ₹299 (46% off), PriceHistory row added.

The other 10 repeats were re-read on Amazon/Flipkart; our price matches on all 10.

## Rejected

- A4 Sticker Notes (Amazon B0HXW3HBK3): unavailable.
- Denver deodorant set (Digihaat): price is not verifiable, low-ticket FMCG.
- Skipped by the script: Digihaat USB hub, Myntra Hindflame cooktop (rejected <24h); Sounce ring light (redirect did not resolve, retries next sweep).

## CEO audit

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals`, `/llms.txt` 200; www 301.
- LIVE 18,853, EXPIRED 504, PENDING 0, null price/image 0, max id 19507.
- Posts today 3, coverless/seo-less 0. Broadcast cursor 19504 (3 behind = this batch).
- Crons 11/11.
