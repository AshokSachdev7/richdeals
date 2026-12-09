# TG monitor 2026-12-09s (~19:45 IST)

**Result: 17 new deals pushed LIVE (bulk 201, count 17). 4 live rows repriced and 1 expired. IndexNow returned HTTP 200 for 24 urls.**

This tick cleared the backlog left by the 12-09 deferrals (TG 12-09g through 12-09r). It read the sidebar, plus about 310 messages each from SB Loots and CoolzTricks and 131 from ONLINE SHOPPING DEALS, via clicks and scrolling (method from tg-monitor 12-08n). The window was posts from 12-08 12:00 to now.

## Pushed (17)

| Store | Item | Price / M.R.P. | Source |
|---|---|---|---|
| Amazon | Ant GM46 wired gaming mouse (B0F5HRXL1D) | ₹199 / ₹799 | SB |
| Amazon | Acer 43" Ultra I 4K Google TV (B0FDW1R3WG) | ₹19,999 / ₹47,999 | SB |
| Amazon | Zebronics CT71 7-in-1 hub (B0HCNT1YGW) | ₹749 / ₹1,799 | SB |
| Amazon | Emboss tree curtains 5 ft ×2 (B0HDHZNR83) | ₹499 / ₹1,199 | CT |
| Amazon | U.S. Polo Assn. men jeans (B0F4KY9VWC) | ₹1,151 / ₹3,475 | OSD |
| Amazon | Energizer LED torch (B016C4ZFCU) | ₹250 / ₹725 | OSD |
| Flipkart | PARXEN 20000mAh 22.5W power bank | ₹899 / ₹3,999 | CT |
| Flipkart | Fire-Boltt Rise Force smartwatch | ₹999 / ₹14,999 | Rogerkart |
| Myntra | Nike Kids Brasilia backpack | ₹1,147 / ₹2,295 | Rogerkart |
| Myntra | Chemistry women straight jeans | ₹358 / ₹3,199 | OSD |
| Myntra | Van Heusen cozy long-sleeve tee | ₹262 / ₹1,049 | OSD |
| Myntra | MANGO MAN V-neck tee | ₹594 / ₹990 | OSD |
| Myntra | Mufti 4 Triple O Five O tee | ₹383 / ₹1,599 | OSD |
| Myntra | Van Heusen Proactive sports bra | ₹424 / ₹1,699 | OSD |
| Myntra | VASTRADO maze textured kurta | ₹538 / ₹1,899 | OSD |
| Myntra | Pepe Jeans lounge pant | ₹511 / ₹1,599 | OSD |
| Myntra | SNEAKARE shoe cleaning kit | ₹152 / ₹499 | OSD |

**How each store was verified:**

- **Amazon:** PDP read in the logged-in tab (`.a-price-whole` and add-to-cart).
- **Flipkart:** in-tab ld+json, InStock. The Fire-Boltt M.R.P. of ₹14,999 is present on the page.
- **Myntra:** curl JSON (`discountedPrice`, `mrp`, at least one size available). Myntra links go through InRDeals.

## Repriced (live dedup hits, with PriceHistory rows)

- **#4848 Lakme 9 to 5 curling mascara:** ₹215 → **₹199**.
- **#13354 Amazon Basics 6" axial fan:** ₹680 → **₹565**.
- **#16242 Crompton DS 500 mixer:** ₹1,699 → **₹1,799**.
- **#3262 Smart and Handsome face wash:** ₹137 → **₹117**.

**Expired:** #16740 Casio LF-30W. The PDP has no buy box and no add-to-cart.

**Unchanged:** #352 Everyuth, at ₹193 on both the PDP and in the DB.

## Rejected

| Item | Reason |
|---|---|
| Sherpa blanket (B0HKDJ44PG) | PDP ₹1,106 vs channel ₹899 |
| Arrow men pants (B0DT477RJW) | PDP ₹959 vs channel ₹539 |
| RR Signature 25L (B0D8LGQTHJ) | Link lands on the Zello PRO 10L variant |
| ARISTO 12L dustbin | No buy box |
| Ear wax kit, RENEE EDP | M.R.P. unclear (per-unit rate) |
| Prestige 3-pc set | Channel price truncated; PDP ₹2,107 (also rejected in IFS 12-09j) |
| Gear backpack (Flipkart) | OutOfStock |
| Bata lace-up (Flipkart) | ₹559 vs channel ₹475 |
| Sonata Splash (Flipkart) | ₹699 vs channel ₹279 |
| Skechers Go Run (Myntra) | ₹2,199 vs channel ₹1,781 (likely coupon-only) |
| Allen Solly handkerchiefs (Myntra) | Unavailable, no discount |
| 4 Ajio items (ONSOLE flip-flops, LI'L TOMATOES ×2, Pepe boys shirt) | Ajio returns 403 to curl; skipped. Not verified, so not pushed |
| Loot, sale-hub, coupon-gated and grocery posts | Skipped by rule |

All 41 processed links are now in `tg-multi-seen.json` (6,657 entries).

**Scripts:**

- `apps/api/_tg1209j-push.mjs`
- `apps/api/_tg1209j-reprice.cjs`

## CEO audit

| Check | Value |
|---|---|
| LIVE / EXPIRED | 17,999 / 490 |
| Null price / null image | 0 / 0 |
| New deal pages spot-check | 4/4 200 |
| Prod | 6/6 200 (desidime 12-09j, 15 min ago) |
| Ingests | All three sources live again: IFS 26, DesiDime 6, TG 17 this evening |
