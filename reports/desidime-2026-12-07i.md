# DesiDime 2026-12-07i (~16:55 IST)

**Result: 7 new LIVE deals (#18512–#18518, bulk count 7, all created). IndexNow returned HTTP 200 for 10 urls.** This tick cleared the 5 candidates deferred since 12-07f and 1 new Flipkart card.

- **Stage 1:** 37 cards, 18 resolved to a product, 2 already in the DB (Dove body wash, boAt Aavante 490), 2 rejected within the last 24 hours, 14 fresh.
- **Skipped by stage 1:**
  - 7 Hamaramall, Shopclues and Plumgoodness cards: no ld+json, so the price can't be verified.
  - Nike Run Defy (Flipkart): the card price is the HDFC-card price.

## Pushed (every price read on the PDP)

| Item | Store | Card | PDP price / MRP |
|---|---|---|---|
| ASIAN Wonder-13 men's running shoe (B07DLBZ3MK) | Amazon | ₹567 | ₹567 / ₹999 (43%) |
| Snazzy bamboo foldable laptop table XL (B083FLC6V4) | Amazon | ₹2,025 | ₹2,025 / ₹2,999 (32%) |
| Lavie Ushawu satchel (B0B3JBRB6J) | Amazon | ₹1,099 | ₹1,099 / ₹4,199 (74%) |
| Skillofun wooden cube puzzle (B007OU63NM) | Amazon | ₹729 | ₹729 / ₹995 (27%) |
| LG 276L 2-star smart inverter fridge (B0GW8PT5TC), deferred since 07f | Amazon | – | ₹30,991 / ₹46,990 (34%) |
| Cadlec LiteCast X1 1080p projector (B0G4QXMG65), deferred since 07f | Amazon | – | ₹3,607 / ₹18,999 (81%) |
| Havells Adonia Spin+ 15L geyser (WGYHPQC6WYMZCHG3), deferred since 07f | Flipkart | ₹11,820 | ₹11,800 / ₹20,490 (42%), InStock |

How each was verified:

- **Amazon:** logged-in tab, `.a-price-whole` in `#corePriceDisplay`, add-to-cart present.
- **Flipkart:** in-tab ld+json, InStock. The real `itm` path was found through an in-tab search.
- **Copy:** the Cadlec copy warns that its MRP is inflated. The Havells copy notes that bank offers can take the price lower (₹8,206 with all offers).

## Rejected (added to `dd-rejected.json`)

- B08NVBKBB1 Khooti jute table cover: card ₹518, PDP ₹528.
- B0B8P8FP2M Daemon cat-ear headphones: card ₹932, PDP ₹999.
- B0DWFBZKJL NIVEA face wash 2-pack (07f): no buy box, so no price and no add-to-cart.
- B0GTZ8WM5W LG 55" NU87 Nano TV (07f): no buy box.

**Process note:** rewriting `dd-rejected.json` with a 1-space indent would have produced a 5,110-line diff. The file was re-saved with its original 2-space indent before commit.

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints + a new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,884 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Newest deal | #18518, 0 min |
| Posts | 530, 0 coverless, 0 without SEO fields. 12-07 IST = 2 (rule met) |
| tg-broadcast cursor | 18497 against DB max 18518. It is moving: it was 18492 at the 16:45 IFS tick |
| Unpushed commits | 0 before this report |
