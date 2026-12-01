# TG-MONITOR tick: 2026-12-01t (about 19:40 IST)

**Result:** **4 new deals LIVE** (#18182–#18185, all Amazon). The bulk push returned `201 count 4`, all created. IndexNow returned **HTTP 200 for 7 urls** (4 slugs plus 3 hubs). Prod spot-check: the YFL blender and Engage deodorant pages return 200.

## Pushed (4)

| # | Deal | ASIN | Price | MRP (off) | Source |
|---|---|---|---|---|---|
| 18182 | YFL Home BlendLab Pro 2.0 1200 W mixer grinder (2% clip coupon note) | `B0DHKWF95W` | ₹3,569 | ₹8,999 (60%) | Channel ₹3,569, matches |
| 18183 | Solimo ceramic coffee mugs 380 ml, set of 2, Sky Blue | `B0CYH7K3DH` | ₹234 | ₹999 (77%) | Channel ₹234, matches |
| 18184 | Rupa Jon men's half-sleeve cotton vest, pack of 3 | `B01N286YMM` | ₹799 | ₹1,170 (32%) | CoolzTricks caption unreadable ("Fast 225 Pack Of 3"); pushed on PDP truth |
| 18185 | Engage Ocean Zest deodorant spray for men, 150 ml | `B08WJQN9V9` | ₹149 | ₹249 (40%) | SB Loots `amazn.lt` link, no price in caption; pushed on PDP truth |

- **Verify:** every price read in the logged-in Playwright Amazon tab: `.a-price-whole` in `#corePriceDisplay`, `.basisPrice` MRP, `#availability` in stock, add to cart present. The YFL clip coupon is carried in `couponNote` plus an extra how-to step; the listed price is the pre-coupon PDP price.
- **Affiliate:** `/dp/<ASIN>?tag=ashoksachdev-21` on all 4.
- **Dedup:** re-checked right before the push against `productId`, `affiliateUrl` containing the ASIN, and slug containing the lowercase ASIN: 0 hits.
- **Image:** `#landingImage` `data-old-hires` on `m.media-amazon.com`; dry run HEAD 200 for all 4.
- **Copy:** PDP title and bullet facts only. ₹ guard passed (script-enforced). Ids read back from the DB (the bulk response returns null ids).

## Repost re-verified (no change)

| # | Deal | PDP / DB |
|---|---|---|
| 12896 | Gear backpack (`B0CHYMQN9Y`) | ₹789, already correct |
| 11191 | RR geyser (`B0D8LH326T`) | ₹5,749, already correct (INDIAN CHEAP DEALS repost) |
| 18130 | JLab JBuds Pods ANC (`B0DWCRT573`) | ₹2,199, already correct |

## Rejected / skipped

| Candidate | Reason |
|---|---|
| Milton Pro Cook triply sauce pan 16 cm (`B08K47RL97`) | Price drift: channel ₹1,010, PDP ₹1,876 / ₹2,840 |
| Dealzone Wipro LED bulbs | `/s?` range post |
| Dealdost Lotus lotions | Loot / range post |
| CoolzTricks Afghani anjeer 1 kg ₹345 (`fkrt.co`) | Grocery / dry fruit |
| CoolzTricks Amazon Now loot, Flipkart supercoins | Pincode-limited / not a product |
| Hidden Loot | Paytm RECH5 recharge |
| IndiaFreeStuff Tips Zepto loot | Selected pincodes |
| Rogerkart "loot fast" | Loot |
| OMG LOOTDEALS | Credit card, not a product |
| Sugar Free, GO DESi laddoo, makhana | Grocery |
| RichDeals | Our own channel |

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile, then recent ONLINE SHOPPING DEALS / CoolzTricks history. Playwright was healthy, so the `t.me/s/` fallback was not needed.

`data/tg-multi-seen.json`: 6,327 → 6,332 entries (4 pushed + Milton reject; repost ASINs were already present).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (4 new slugs): **HTTP 200, 7 urls** |
| Sitemap | ISR, at most 30 min stale. These deals are outside the top-100 index set, so noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,562 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18185 (this tick); cursor 18181. External cron picks up #18182–#18185 next runs | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- IFS redirector dead in ingest 12-01j (3 of 3). The thumb-id fallback covers Amazon only; Flipkart cards are lost while it is down.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry. Watch.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
