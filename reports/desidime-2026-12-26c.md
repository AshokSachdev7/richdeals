# DesiDime ingest 2026-12-26c (22:34 IST)

Sweep: 35 cards, 14 junk/other-store dropped, 20 resolved to a product, 1 dropped (iPhone cover pointing at an Amazon store page), 7 already in DB, 3 rejected in the last 24h, 10 fresh.

Result: **6 live** (#19533-#19538), 4 fresh rejected. IndexNow HTTP 200 for 9 URLs. All 6 deal pages return 200 with the right price in the JSON-LD.

## Pushed live

| Deal | Price | MRP | Store |
|---|---|---|---|
| Colorbar Magic Dry Elixir Nail Lacquer, Pink Crystal 12 ml (#19533) | ₹163 | ₹325 | Nykaa |
| Note Natural Look Eyebrow Pencil, shade 2 (#19534) | ₹325 | ₹649 | Nykaa |
| Sanfe Wing In A Wink Eyeliner with Stamp 3 g (#19535) | ₹120 | ₹269 | Nykaa |
| Makeup By Siti MumbaiGlam 3D False Eyelashes, 10 pairs (#19536) | ₹499 | ₹1,400 | Nykaa |
| IRIS All About That Drama Mascara, Black (#19537) | ₹496 | ₹999 | Myntra (InRDeals) |
| Pinacolada Women's Zip-Front Bomber Jacket, Multi (#19538) | ₹455 | ₹3,499 | Ajio |

Notes:
- All six prices were read on the product page in the browser. Nykaa and Ajio go through Cuelinks.
- Bomber jacket: S, M and XL in stock, L sold out. The copy says so.
- IRIS mascara: Myntra's title says 12 ml, its details say 20 gm. The copy tells buyers to check.
- The jacket uses the Ajio code as productId, like our other Ajio rows. The DesiDime script uses a URL hash, so its own dedup will not recognise this row; the hash is only held back by the 24h reject list.

## Repriced

None. All 7 repeats were re-read on the store page, in stock at our price: #19474, #19506, #19505, #1489, #19340, #19403, #19341.

## Rejected

- Asian crawling rabbit toy (Amazon B0FV2XRTZ6): card ₹136, page ₹499.
- Digihaat, 3 deals (NIRA incense ₹299, Champion power bank ₹399, laptop stand ₹229): prices matched, but stock could not be confirmed without a PIN code. The power bank and stand are also non-returnable.

## CEO audit

- Endpoints `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals`, `/llms.txt` all 200; www 301 to the apex.
- LIVE 18,879, EXPIRED 509, PENDING_REVIEW 0, live deals with null price/image 0.
- Posts today 3 (target met), posts without cover 0, without SEO fields 0.
- Broadcast cursor 19532, max deal id 19538: only this batch is queued.
- Session crons 11/11.
