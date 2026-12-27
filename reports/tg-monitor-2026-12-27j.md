# Telegram deal monitor 2026-12-27j (09:04 IST)

**0 new deals, 1 expired. Two groups posted since the last scan (08:03 IST): one post was a coffee jar now out of stock, the other was category links only.**

## New posts checked

| Group | Time | Post | Result |
|---|---|---|---|
| Dealzone | 08:16 | "145", link.amazon/B0cv17IGk → Amazon B09P8VB1QC, Tata Coffee Gold 50 g | Amazon shows "Currently unavailable" and no Add to Cart. Already on the site as #11587 |
| CoolzTricks | 08:05 | Water heaters, room heaters, kettles (7 links) | All 7 open Amazon search pages, not products. Skipped |

## Change made

#11587 (Tata Coffee Gold 50 g, was ₹200) was LIVE for a product that cannot be bought. It is now EXPIRED, and its description says when it was found unavailable. It is not one of the top-100 indexed deals and no blog post links to it. The live page returns 200 with the expired banner and `Discontinued` in its schema. IndexNow: HTTP 200, 4 URLs.

## Coverage

- Opened: Dealzone, CoolzTricks, Rogerkart (newest still 07:41), SB Loots (newest still the 02:35 promo, id 320716).
- Sidebar only, nothing newer than Saturday: ONLINE SHOPPING DEALS, Dealdost, IndiaFreeStuff Tips, Hidden Loot, OMG LOOTDEALS, INDIAN CHEAP DEALS, NonStopDeals, Loot Deals 24x7.
- Not checked: Deal Dibba, which is not in the sidebar.

## CEO audit

- `/`, `/offers`, `/blog`, `/guides`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- Deals after the change: 18,998 live, 534 expired, 0 pending, 0 live without a price or image.
- Posts: 3 on 26 December, 2 so far on 27 December (minimum met; next blog tick 12:39 IST). No post is missing a cover or SEO fields.
- Broadcast cursor 19659, newest deal id 19682: the broadcast is working through the 28 deals from the 27e indiafreestuff tick, 23 left.
- Session crons 11 of 11. Unpushed commits before this report: 0.

## Open

#2901, #2564 and #14357 (Amazon) still had no price or buy option at about 08:55 IST. #4171 (Flipkart) was not re-read. All four are top-100 indexed deals and stay LIVE for now.
