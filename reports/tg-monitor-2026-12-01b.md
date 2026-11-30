# TG-MONITOR tick: 2026-12-01b (about 01:47 IST)

**Result:** **0 new deals.** **1 reprice:** #6422 Odonil neem air freshener moved from ₹308 to **₹397** (M.R.P. ₹450, 12% off), with a PriceHistory row written. **1 skip:** a TWC copper wire variant could not be identified. **1 unchanged:** Philips HL7759/00 #13507 at ₹2,799. IndexNow returned **HTTP 200 for 4 urls** (1 slug plus 3 hubs). The prod slug returns 200.

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile. Playwright was healthy, so the fallback was not needed.

| Group | Newest post | Verdict |
|---|---|---|
| Dealzone (01:04 AM) | "110" `link.amazon/B0eTKRAId` → B0F4RHPBYK (tag `glitzdeal05-21`) | Already LIVE #6422. PDP re-read showed drift, so it was **repriced** |
| SB Loots And Deals (12:51 AM) | "110" `amazn.lt/mYZvMPdt` (48g x pack of 8) → B0F4RHPBYK | Cross-post of the Dealzone post |
| CoolzTricks (12:51 AM) | "5316" `amzn.to/4jqSvA0` → B0CC976SKM (TWC copper wire) | **Skip:** variant not identifiable (see below) |
| ONLINE SHOPPING DEALS (12:48 AM) | Philips HL7759/00 ₹2799 `link.amazon/B03Y2KrbJ` → B0BSV42486 | Already LIVE #13507 at ₹2,799. PDP re-read: ₹2,799. Unchanged |
| Rogerkart, Dealdost, INDIAN CHEAP DEALS, Hidden Loot | Same posts as 12-01a | Seen or skip |
| IndiaFreeStuff Tips, OMG LOOTDEALS, NonStopDeals | Stale | Skip |

## Verification (logged-in Amazon tab, same-origin fetch)

| ASIN | `#corePriceDisplay .a-price-whole` | M.R.P. | Stock | Image | Verdict |
|---|---|---|---|---|---|
| B0F4RHPBYK | **₹397** | ₹450 | In stock, add-to-cart present | `81DF2bXhXAL` | The post's "110" matches nothing: not the PDP price, and no clip coupon. The DB had ₹308 / M.R.P. ₹560 (stale). **Repriced #6422 to ₹397 / ₹450** |
| B0CC976SKM | ₹24,328 (6 SQMM, 180 m variant) | ₹25,000 | In stock | `61k+oBTooiL` | The text "5,316" is not in the page HTML. The twister has many length, colour and SQMM variants, and the post does not name which one is ₹5,316. **Skipped.** This matches the IFS 12-01a rejection of the same ₹5,316 TWC card |
| B0BSV42486 | ₹2,799 (= live #13507) | ₹6,295 | In stock, add-to-cart present | `71dwheuWUCL` | Unchanged |

None of the three PDPs showed a clip coupon.

## Reprice detail (#6422)

- Updated with `prisma.deal.update`: price 397, M.R.P. 450, discountPct 12. A `PriceHistory` row was written, so `priceValidUntil` stays fresh. The earlier history was ₹199, then ₹364, then ₹308.
- Copy fix: the title is now "… Neem Blocks at ₹397 (12% Off) – Amazon". The description sentence now reads ₹397 against an M.R.P. of ₹450, 12% off. The ₹ guard passed: every ₹ in the title, description and how-to equals the price or the M.R.P.
- The slug did not change (no bulk upsert was used): `odonil-neem-bathroom-toilet-air-freshener`.
- `data/tg-multi-seen.json` now has 6,292 entries (11 added: 4 shortlinks, their codes and 3 ASINs).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 4 urls` |
| Prod `/odonil-neem-bathroom-toilet-air-freshener` | 200 |
| Sitemap | ISR (30 min). Nothing new to add |
| `llms.txt` | Force-dynamic, carries the new price immediately |

## CEO audit (about 01:47 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.20s, `/offers` 0.08s, `/blog` 0.56s, `/sitemap.xml` 0.08s, `/feed.xml` 0.08s, `/api/deals` 0.12s, all 200 | OK |
| LIVE / PENDING_REVIEW | 17,446 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18069 | OK |
| Broadcast cursor | 18069 = DB max | OK |
| Posts | 518, 0 coverless, 0 SEO-less. 12-01 IST = 1; CONTENT-SEO adds the second at about 06:39 IST | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback covers part of it.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
