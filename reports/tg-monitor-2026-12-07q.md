# TG monitor 2026-12-07q (~17:00 IST)

**Result: 2 new deals pushed LIVE (bulk count 2) and 1 repriced. IndexNow returned HTTP 200 for 6 urls.**

The sidebar shows new posts since 12-07p from 3 groups: CoolzTricks 16:54, SB Loots 16:55 and Dealzone 16:41. The other 10 groups have nothing new.

## Pushed

| Deal | Store | Price / MRP | How it was verified |
|---|---|---|---|
| Amazon Basics Multi-Kettle Steamer 1.2L 600W (B0F6V8QHWH) | Amazon | ₹1,269 / ₹2,799 (55%) | Logged-in tab: `.a-price-whole` 1,269, `.savingsPercentage` −55%, In stock, add-to-cart present |
| USHA Aqua Mist 2000 W steam iron (IRNHM44N8E8XGYZT) | Flipkart | ₹2,299 / ₹4,199 (45%) | In-tab ld+json 2299 InStock. ₹2,184 needs a bank offer. A sibling `itm` path serves the same pid (selectedPid confirmed) |

## Repriced

- **#15607 Kenstar Aster Smart 4.5L air fryer (AFRHP53ZWUP4JBEK):** reposted by Dealzone at ₹3,099. Flipkart ld+json reads 3099 InStock, MRP ₹9,990. The DB had ₹2,799 / 72%; it is now ₹3,099 / 69% in price, title and description, with a PriceHistory row.

## Skipped

- **Preethi Taurus 1000 W juicer mixer grinder (MIXGF8QFKJJYYJFJ):** the channel said ₹6,999 but Flipkart reads ₹7,890 (the channel price is gone).
- **Titan Tonneau men's watch (Myntra 34254658), SB Loots:** the post is "₹442 off with ICICI card". Myntra price = MRP = ₹12,595, so there is no discount without that card.

All 10 handled links and ids are now in `tg-multi-seen.json` (6,541 entries).

## CEO audit

| Check | Value |
|---|---|
| Prod 6 endpoints + a new deal page | 7/7 200 |
| LIVE / PENDING / EXPIRED | 17,886 / 0 / 484 |
| LIVE null price / null image | 0 / 0 |
| Newest deal | #18520, 0 min |
| Posts | 530, 0 coverless, 0 without SEO fields. 12-07 IST = 2 (rule met; the CONTENT-SEO cron fires at 18:39 IST) |
| tg-broadcast cursor | 18512 against DB max 18520, catching up (18497 → 18512) |
| Unpushed commits | 0 before this report |
