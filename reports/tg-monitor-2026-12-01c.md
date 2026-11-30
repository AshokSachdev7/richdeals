# TG-MONITOR tick: 2026-12-01c (about 02:40 IST)

**Result:** **1 new deal LIVE:** #18070 Himalaya Erina-EP tick and flea shampoo for dogs and cats, 200 ml, at **₹139** (M.R.P. ₹290, 52% off). The push returned HTTP 201 with count 1, `created:true`. **1 unchanged:** Philips HL7759/00 #13507 at ₹2,799. IndexNow returned **HTTP 200 for 4 urls** (1 slug plus 3 hubs). The prod slug returns 200.

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile. Playwright was healthy, so the fallback was not needed.

| Group | Newest post | Verdict |
|---|---|---|
| ONLINE SHOPPING DEALS (02:07 AM) | Himalaya Erina-EP shampoo "₹139" `link.amazon/B03CDFOwl` → B073RVF88P (tag `vivek123034-21`) | **New**, verified, pushed |
| Dealzone (01:46 AM) | Philips mixer grinder 750W "2799" `link.amazon/B01ibgZ4k` → B0BSV42486 (tag `glitzdeal05-21`) | Cross-post. Already LIVE #13507 at ₹2,799. Unchanged |
| SB Loots And Deals (02:30 AM) | Settings promo | Skip, not a deal |
| CoolzTricks, Rogerkart, INDIAN CHEAP DEALS | RR geyser, Boldfit jacket, TWC 5316 | Already seen |
| Hidden Loot, IndiaFreeStuff Tips, OMG LOOTDEALS | Swiggy coupon, Instamart, credit card | Skip, not single-product |
| NonStopDeals | Stale | Skip |

## Verification (logged-in Amazon tab, same-origin fetch)

| ASIN | `#corePriceDisplay .a-price-whole` | M.R.P. | Stock | Image | Verdict |
|---|---|---|---|---|---|
| B073RVF88P | **₹139** (= post) | ₹290 (52% off) | In stock, add-to-cart present | `51UYPTXkUhL` (HEAD 200) | Dedup (productId OR slug OR affiliateUrl contains the ASIN): 0 matches. **Pushed** |
| B0BSV42486 | ₹2,799 (= live #13507) | ₹6,295 | In stock | — | Unchanged |

Neither PDP showed a clip coupon.

## Push detail

- Slug: `himalaya-erina-ep-shampoo-200ml-tick-flea-dogs-cats-b073rvf88p`
- Affiliate: `https://www.amazon.in/dp/B073RVF88P?tag=ashoksachdev-21`. The source tag was stripped.
- Copy is original and built from the PDP title only. The ₹ guard passed: every ₹ in the title, description and how-to equals the price or the M.R.P.
- `data/tg-multi-seen.json` now has 6,297 entries (5 added: 2 shortlinks, 2 codes, 1 ASIN; B0BSV42486 was already present).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 4 urls` |
| Prod `/himalaya-erina-ep-shampoo-200ml-tick-flea-dogs-cats-b073rvf88p` | 200 |
| Sitemap | ISR (30 min). New rows are outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the deal immediately |

## CEO audit (about 02:40 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.19s, `/offers` 0.10s, `/blog` 0.52s, `/sitemap.xml` 0.05s, `/feed.xml` 0.10s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / PENDING_REVIEW | 17,447 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18070 (this tick) | OK |
| Broadcast cursor | 18069 against a DB max of 18070. The gap is the row just pushed; the external cron picks it up next run | OK |
| Posts | 518, 0 coverless, 0 SEO-less. 12-01 IST = 1; CONTENT-SEO adds the second at about 06:39 IST | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback covers part of it.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
