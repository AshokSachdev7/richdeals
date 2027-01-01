# Telegram deal monitor 2027-01-01e

Covers four ticks: 01e (fired about 12:03 IST), 01f (13:13), 01g (14:03) and 01h (15:17). They were not scanned separately: one scan at 15:20 IST read everything since 11:18. Pushed 16:23 IST, jointly with ifs 01e and 01f.

**Result: 14 new deals live, 11 existing rows repriced.** 51 messages in 4 of 12 groups (Dealdost 22, SB Loots 23, NonStopDeals 3, INDIAN CHEAP DEALS 3). Deal Dibba is not in the sidebar.

| # | Deal | Store | Price | MRP |
|---|---|---|---|---|
| #20965 | Halonix 1200W Halogen Room Heater with Oscillation | Amazon | 1999 | 3999 |
| #20966 | Meyer Pre-Seasoned Cast Iron Frypan | Amazon | 1863 | 2825 |
| #20967 | Orient Electric Comforter 11 Fin Oil Filled Radiator | Amazon | 10890 | 17990 |
| #20968 | Safari Omega 30 L Formal Backpack with Rain Cover | Amazon | 679 | - |
| #20969 | Dr. Fixit Plaster Master, 5 L | Amazon | 899 | - |
| #20970 | Bergner Ultimate Non Stick Casserole 28 cm, 6 L | Amazon | 2198 | 5145 |
| #20971 | ZEBRONICS PIXAPLAY 24 Projector, 4000 Lumens | Amazon | 9499 | 31999 |
| #20972 | Philips 10W LED Bulb 3-in-1 Scene Switch, Pack of 4 | Amazon | 399 | 1396 |
| #20973 | Fire-Boltt Fire-Lens F1 AI Camera Smart Glasses | Amazon | 5999 | 19999 |
| #20974 | Halonix 2.9W B22 Cool White LED Bulb, Pack of 25 | Amazon | 1043 | 2725 |
| #20975 | Plantex Platinum Ceramic Wash Basin, 16x16x5 inch | Amazon | 2449 | 7189 |
| #20976 | Lifelong 900 ml Copper Water Bottle | Amazon | 621 | 1399 |
| #21008 | Bata Men Sandals | Flipkart | 199 | - |
| #21013 | The Indian Garage Co Men Relaxed Fit Beige Cargos | Myntra | 839 | 3649 |

Myntra 41699425: the channel said 620, the product page said 839. The page price was published.

## Existing rows

Found while checking the Telegram and indiafreestuff candidates together.

| Row | Old price | New price |
|---|---|---|
| #10517 | 674 | 685 |
| #10333 | 1153 | 289 |
| #11987 | 125 | 119 |
| #18654 | 262 | 225 |
| #2087 | 544 | 546 |
| #1712 | 107 | 169 |
| #8371 | 90 | 94 |
| #13508 | 1242 | 1007 |
| #20638 | 235 | 448 |
| #16702 | 1293 | 1200 |
| #12585 | 999 | 799 |

The chapped-lips post was updated to match the new price of the product it links. All 11 pages were checked live after the cache purge.

## Not published

- 30 links: 27 resolved, 3 SB Loots links did not and were not checked.
- Hub pages, multi-product posts, groceries and cosmetics.
- A CG cooler with no buy box, and one product already on the reject list.

## Freshness

One joint push of 49 deals (#20965-#21013) at 16:22-16:23: API created 49, live check 49/49, IndexNow HTTP 200 (52 URLs), Bing 200 (49).

Repriced rows and the post: IndexNow HTTP 200, Bing 200.

## CEO audit (16:38)

Home, /offers, /blog, /sitemap.xml, /feed.xml, /llms.txt and /api/deals all returned 200 (slowest 0.58 s). Live 20,040, expired 823, pending 0, null price 0, null image 0. Posts today 3, none without cover or SEO fields. Broadcast cursor 20979 against DB max 21013: the external broadcast job was still working through the 16:23 batch. C: 41 GB free. Unpushed commits 0. Crons 11 of 11 (checked 15:52).
