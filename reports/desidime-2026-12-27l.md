# DesiDime ingest 2026-12-27l (22:29 IST)

Sweep: 32 cards, 14 dropped by the title and store filter, 13 resolved to a product. 4 were already in our database and 2 were rejected in the last 24 hours, which left 7 fresh candidates.
Result: 5 new deals, 1 existing page corrected. IndexNow: HTTP 200 for 9 URLs (6 deal pages plus 3 fixed paths). Bing: HTTP 200 for the 6 deal pages.

## Published

- #19870 PUMA Softride Mesh ballerinas, women, blue, Lifestyle, ₹2,249 (M.R.P. ₹4,499). UK 3 to 7; the page said only 10 left. First deal from this store, so a new store page, `/stores/lifestyle`, now exists. It has no logo yet.
- #19871 Chantecaille Rose De Mai cleansing balm 75 ml, Nykaa, ₹5,850 (M.R.P. ₹9,750).
- #19872 Lenovo IdeaPad Slim 3 Gen 11, Core Ultra 5 322, 16 GB/512 GB, Flipkart, ₹88,900. The card's ₹79,990 is after offers, so we did not use it. No M.R.P. listed.
- #19873 Kreo Anzu V2 gaming mouse, Flipkart, ₹1,999 (M.R.P. ₹4,999). The card's ₹1,519 is after offers.
- #19874 Maplin Boat Touch 60 cm auto-clean chimney, Flipkart, ₹5,665. Page M.R.P. ₹29,990 implies 81% off, so we left it out. 3.3 from 27 ratings, stated on our page.

## Changed

- #19585 Embox travel adapter, Amazon: price still ₹196. Removed the ₹3,999 M.R.P. and the "95% off" claim from the title and description, because that M.R.P. is not believable.

The 5 new pages passed the live check, and #19585 shows the corrected text after the page cache was purged.

## Repeats re-read on the product page

All unchanged: #19478 Solimo shot glasses ₹193, #18463 ATOM A121 scale ₹125, #19585 Embox adapter ₹196, #19711 Cello Diamond set ₹477 (the card's ₹333 was not on the page).

## Not published

- JBL Control One PRO B01BM9V2K4: only 2 left, and the page says ₹13,199 while the card says ₹11,831.
- Cetaphil B0HD6WSL3Z: no featured offer.
- Dish cloth B0GJLJQV8B: minimum quantity 3.
- Neck pillow NPEHRY9QGMQECZCK, Instamart gold coin, Flipkart Minutes bulb: rejected before.
- E-COSMOS basket, Nykaa sale, Myntra short kurtis: sale hubs or links that did not resolve to one product.

## CEO audit

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals`, `/stores/lifestyle`: all 200.
- 19,114 deals live, 610 expired, 0 pending, 0 live without a price or image.
- Posts today: 4 (the daily cap). 0 posts without a cover or SEO fields.
- Telegram broadcast cursor 19869, newest deal 19874: only this batch is waiting for the next broadcast run.
- Session crons: 11 of 11 present. No unpushed commits before this report.
- Still open: #305 has two wrong price history rows from July (₹55 and ₹53). Deleting them needs the owner's OK.
