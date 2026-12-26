# Telegram deal monitor 2026-12-27a (00:03 IST)

**8 new deals live, 4 live deals re-read with no price change. IndexNow HTTP 200 (11 URLs).**

## Coverage

- Read to the newest message: Dealdost, CoolzTricks, Rogerkart, IndiaFreeStuff Tips, ONLINE SHOPPING, Dealzone, SB Loots, Hidden Loot.
- Dormant, checked in the sidebar only: NonStopDeals, Loot Deals 24x7, OMG LOOTDEALS, INDIAN CHEAP DEALS.
- Not checked: Deal Dibba, which is not in the sidebar.
- 49 links checked, 19 of them new to the seen list by short link.

## New

| Id | Store | Product | Price | MRP | Off |
|---|---|---|---|---|---|
| 19568 | Amazon | Jack & Jones Men's Oversized Graphic T-Shirt (Beige) | ₹560 | ₹2,799 | 80% |
| 19569 | Amazon | Saffola Masala Oats Classic Masala 1 kg (Pack of 2) | ₹198 | ₹918 | 78% |
| 19570 | Flipkart | Himalaya Happy Baby Gift Pack 7 in 1 | ₹335 | ₹715 | 53% |
| 19571 | Flipkart | Himalaya Happy Baby Gift Pack with Bib, 9 in 1 | ₹679 | ₹1,615 | 58% |
| 19572 | Flipkart | Himalaya Baby Massage Oil 500 ml | ₹313 | ₹580 | 46% |
| 19573 | Flipkart | Himalaya Gentle Baby Lotion (Pump Bottle) | ₹249 | ₹460 | 46% |
| 19574 | Flipkart | Himalaya Gentle Baby Soap 75 g (Pack of 4) | ₹142 | ₹240 | 41% |
| 19575 | Flipkart | Cantus 4-Tier Plastic Storage Trolley | ₹282 | - | - |

- All were in stock on the product page, and all 8 deal pages return 200 with the same price in the schema.
- The Flipkart pages also show a lower "Buy at" price that depends on offers. We publish the normal page price.
- The trolley's claimed MRP (₹2,799, 90% off) is left out because it is not believable.
- The lotion page does not state a size in the text we read, so the deal tells buyers to check it.
- The T-shirt has no ratings and the oats have only 7. Both deal pages say so.

## Already live, no change

Re-read on Amazon, in stock, within ₹1 of our price: #374 Solimo whisky glasses, #19476 Beardo combo, #19477 Kingsway sun shades, #19478 Solimo shot glasses.

## Skipped

- Hamaramall, 4 products: no readable price through curl, and the browser load timed out.
- True Elements oats (B01LN5RJD6): rejected in an earlier run.
- Category, search and brand pages: Kotty, Attro, Sonata, Highlander, Mast & Harbour, GUESS, Onesis, smartwatches, trolley bags, flip-flops, pendants.

## Audit

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals`: all 200.
- Deals: 18,916 live, 509 expired, 0 pending, 0 live without a price or image.
- Posts: 3 on 26 December. 0 so far on 27 December, minutes after midnight; the CONTENT-SEO cron is due at about 00:39. No post is missing a cover or SEO fields.
- Broadcast cursor 19567, newest deal 19575: only this batch is waiting for the external broadcast job.
- Session crons: 11 of 11 present. Unpushed commits before this report: 0.
