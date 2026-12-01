# TG-MONITOR tick: 2026-12-01v (about 21:45 IST)

**Result:** **4 new deals LIVE** (#18202–#18205, all Amazon) and **1 reprice** (#10203). The bulk push returned `201 count 4`, all created. IndexNow returned **HTTP 200 for 8 urls** (4 new + 1 repriced slug, plus 3 hubs). Prod spot-check: the BSB HOME blanket page returns 200.

## Pushed (4)

| # | Deal | ASIN | Price | MRP (off) | Source |
|---|---|---|---|---|---|
| 18202 | The Souled Store Solids powder blue pullover | `B0CPM9JK95` | ₹1,199 | ₹2,999 (60%) | SB Loots `amazn.lt/NzXybx1s`; channel ₹1,199, matches |
| 18203 | LuvLap Milky Soft baby shampoo, 400 ml | `B0FGJS4MCR` | ₹104 | ₹350 (70%) | SB Loots `amazn.lt/qEjfRpsg`; channel ₹104, matches. PDP "Only 1 left in stock"; the copy says so |
| 18204 | LuvLap baby wash, 400 ml | `B0FGXK8DR7` | ₹107 | ₹330 (68%) | SB Loots `amazn.lt/mFjp2zzC`; channel ₹107, matches |
| 18205 | BSB HOME 280 GSM micromink embossed double-bed blanket | `B0HFRYFM6K` | ₹639 | ₹2,499 (74%) | CoolzTricks `amzn.to/4jMt9h7`; channel "639 + coupon". Pushed at ₹639; the copy notes an extra clip coupon without a ₹ figure |

- **Verify:** every price read in the logged-in Playwright Amazon tab: `.a-price-whole` in `#corePriceDisplay`, `.basisPrice` MRP, `#availability`, add to cart present.
- **Affiliate:** `/dp/<ASIN>?tag=ashoksachdev-21` on all 4.
- **Dedup:** checked right before the push against `productId`, `affiliateUrl` containing the ASIN, and slug containing the lowercase ASIN: 0 hits.
- **Image:** `#landingImage` `data-old-hires` on `m.media-amazon.com`; dry run HEAD 200 for all 4.
- **Copy:** PDP title and bullet facts only. ₹ guard passed (script-enforced). Ids read back from the DB (the bulk response returns null ids).

## Repriced (1)

| # | Deal | Was | Now |
|---|---|---|---|
| 10203 | Dabur Dant Rakshak toothpaste 700 g (175 g × 4) (`B0F8Q5GVPK`) | ₹199 / ₹418 (52%) | ₹275 / ₹418 (34% off) |

- Channel post said ₹109; the PDP does not show that. Pushed on PDP truth. Title and description rewritten; `PriceHistory` row written (#18906). Slug and affiliate URL unchanged.

## Repost re-verified (no change)

| # | Deal | PDP / DB |
|---|---|---|
| 18060 | MILTON Pacific (`B07D9GVS1Q`) | ₹199 / ₹270, already correct |
| 18193 | MILTON Oscar 1000 set of 6 (`B077SPF7WC`) | ₹199 / ₹540, already correct |
| 10263 | MILTON Oscar (`B0784SZJGB`) | ₹199 / ₹270, already correct |

## Rejected / skipped

| Candidate | Reason |
|---|---|
| Himalaya Healthy Pet dog food 10 kg (`B08QG18GGV`) | No buy box: no price, no add to cart |
| SB Loots "Women Salwar Suit @299" (`amazn.lt/Yz1hfBRF`) | Resolves to an `/s?` search page |
| SB Loots "himalaya dog" | Search page (1-48 of 597 results) |
| SB Loots AJIO Buda jeans | Range post |
| Dealzone Milton "upto 81%" | Range post |
| Dealdost Lotus, Rogerkart | Loot |
| Hidden Loot | Paytm recharge |
| IndiaFreeStuff Tips Zepto | Selected pincodes |
| INDIAN CHEAP DEALS RR geyser | Unchanged since 12-01t |
| OMG LOOTDEALS | Credit card, not a product |
| ONLINE SHOPPING DEALS Morisons | Already #18191 |
| RichDeals | Our own channel |

## Sidebar read

One `browser_evaluate` over `.chat-list .ListItem.Chat` in the Playwright richDeals profile, then recent history in the active groups. Playwright was healthy, so the `t.me/s/` fallback was not needed.

`data/tg-multi-seen.json`: 6,335 → 6,343 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (5 slugs): **HTTP 200, 8 urls** |
| Sitemap | ISR, at most 30 min stale. These deals are outside the top-100 index set, so noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,582 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18205 (this tick); cursor 18201. External cron picks up #18202–#18205 next runs | OK |
| Posts | 519, 0 coverless. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- IFS redirector dead in ingest 12-01k (1 of 1 probe). The thumb-id fallback covers Amazon only; Flipkart cards are lost while it is down.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry. Watch.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
