# DesiDime 2026-12-06a (~17:10 IST)

**Result: 7 new LIVE deals (#18435 to #18441): 3 Amazon and 4 Flipkart. 3 rejected. IndexNow HTTP 200 for 10 URLs.** This is the first DesiDime tick since 12-04h, when the cron expired.

## Stage 1 (`ingest-desidime.mjs`)

- **Run 1:** `/new` answered 200 but with 5 KB and 0 cards. A curl probe right after got 389 KB and 20 `<article>` cards with no Cloudflare challenge, so the failure was transient.
- **Run 2:**
  - 33 cards found; 17 dropped as junk, other-store, category or sale-hub posts.
  - 14 resolved to a product.
  - 2 were already in the DB: B0G146K989 Amazon Basics pads (pushed today in IFS 12-06a) and the Bosch 335L.
  - 2 were blocked as rejects from the last 24 hours.
  - 10 fresh candidates were left.

## Verification

- **Amazon:** read in the logged-in tab (`#corePriceDisplay`, add-to-cart, M.R.P. line).
- **Flipkart:** in-tab fetch. In all 4 cases the ld+json price, the visible ₹ price and the card price match, and the item is InStock. The visible MRP matches the card MRP.

## Pushed

| # | Store | Item | Price | MRP | Off |
|---|---|---|---|---|---|
| 18435 to 18441 | Amazon | Lakmé VitC Superglow primer 30g | ₹187 | ₹435 | 57% |
| | Amazon | Sanfe twin-blade body razors, pack of 5 | ₹44 | ₹99 | 56% |
| | Amazon | Indian Garage Co badges trucker jacket | ₹649 | ₹3,249 | 80% |
| | Flipkart | Dubstep Pop 1400 14W speaker | ₹599 | ₹6,999 | 91% |
| | Flipkart | GOBOULT EQCharge neckband | ₹699 | ₹4,499 | 84% |
| | Flipkart | ZEBRONICS Zeb-Fit S4 smart band | ₹2,399 | ₹5,999 | 60% |
| | Flipkart | PTron Bassbuds Vibe TWS | ₹599 | ₹2,899 | 79% |

The bulk push answered 201 with count 7. All rows are LIVE and all 7 images returned 200. Affiliate links:

- Amazon: `?tag=ashoksachdev-21`
- Flipkart: canonical `/p/itm…?pid=…&affid=djhackraj`

## Rejected (added to `dd-rejected.json` with a Date.now() timestamp)

| ASIN | Item | Reason |
|---|---|---|
| B0GTZ8TN6P | PROWL kojic lip balm | Card ₹146, PDP ₹148: drift over ₹1 |
| B0DVC86S9Y | Canon PIXMA G3780 | Card ₹17,789, PDP ₹19,038 |
| B01M0SACIW | Van Heusen briefs | No add-to-cart |

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints plus a new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,809 / 0 / 482 |
| LIVE null price / null image | 0 / 0 |
| Broadcast cursor vs DB max | 18405 vs 18441. The external cron is draining it |
| Unpushed commits | 0 before this report |
