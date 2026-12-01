# TG-MONITOR tick: 2026-12-01m (about 12:50 IST)

**Result:** **0 new deals, 0 reprices.** Both Amazon candidates failed PDP verification. No batch was pushed, so no IndexNow ping was due.

## Candidates

| Candidate | Source | Resolved | PDP | Verdict |
|---|---|---|---|---|
| WildHorn leather laptop messenger bag, up to 15" | ONLINE SHOPPING DEALS (11:56 AM), "Deal Price ₹527", `link.amazon` shortlink | `B0FWD1ZJKT` (source tag `vivek123034-21`) | No buybox: no `#corePriceDisplay` price, no add to cart, only "See All Buying Options" | **Reject**: the ₹527 offer is gone |
| WildHorn genuine leather laptop bag, 15.6" | Dealzone (11:45 AM), "362", `link.amazon` shortlink | `B09RSV7CRX` (source tag `glitzdeal05-21`) | `.a-price-whole` 3,695, MRP ₹6,999, in stock, add to cart present | **Reject**: price drift, channel ₹362 vs PDP ₹3,695 |

- Both shortlink codes differed from the real ASIN; resolved with curl before dedup.
- Dedup: neither was in `tg-multi-seen.json`, and neither had a DB row by `productId`, `affiliateUrl` or `slug`.

## Skipped

| Candidate | Reason |
|---|---|
| SB Loots (12:36 PM) Myntra women's sweatshirts "Upto 88% OFF" | Multi-product listing, not a single product |
| CoolzTricks loot master link | Not a single product |
| IndiaFreeStuff Tips (Zepto), Hidden Loot (Swiggy), OMG LOOTDEALS (credit card), Rogerkart (loot) | Not single-product |
| Dealdost (Boldfit jacket), INDIAN CHEAP DEALS (RR geyser) | Unchanged since last tick, already seen |
| NonStopDeals | Stale |

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile. Playwright was healthy, so the fallback was not needed.

`data/tg-multi-seen.json` went from 6,307 to 6,309 entries (the two rejected ASINs, so they are not re-checked).

## Freshness

| Check | Result |
|---|---|
| IndexNow | Not run: no deals pushed or repriced this tick |
| Sitemap | ISR, unchanged |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,492 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18115 / 18115, caught up | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The og:image thumb-id fallback recovered 20 of 35 ids in ingest 12-01f.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
