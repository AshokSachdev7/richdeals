# TELEGRAM-DEAL-MONITOR tick: 2026-11-30r (about 17:45 IST)

**Result:** **3 new deals LIVE** (#18011 to #18013, all Amazon) and **1 repriced**. The push returned HTTP 201 with count 3, and all 3 rows came back `created:true`. IndexNow returned **HTTP 200 for 7 urls** (4 slugs plus 3 hubs).
- **Dabur Chyawanprash 900 g:** the post's ₹127 is a Hyderabad-only price, so it was not used. DB row #16936 showed ₹292, but the national PDP reads ₹276 (M.R.P. ₹450). The row was **repriced to ₹276** (39% off), its copy was rewritten, and a PriceHistory row was written.
- **Kenstar 5.5 L geyser:** a duplicate of #18007 at the same ₹3,099. No change.

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. Playwright was healthy, so the `t.me/s` fallback was not needed.
- One `browser_evaluate` read the sidebar. Groups with new posts since the 16:45 tick were opened with a trusted click on their `a[href="#<chatid>"]` row.

| Post since the 16:45 tick | Link | Status |
|---|---|---|
| CoolzTricks 17:29, Symbol thermal set @699 | `link.amazon/B00Fq5TrK` → B0DC68FGXS | **New**, #18011 |
| ONLINE SHOPPING DEALS 17:08, heel grips @205 | `link.amazon/B0h8tiAqb` → B0HJCRG71X | **New**, #18012 |
| ONLINE SHOPPING DEALS 17:14, ceramic bowl set (text cut off at "₹32") | `link.amazon/B0cCC9M3f` → B0F1TV315H | **New**, #18013. The PDP reads ₹325 |
| CoolzTricks 17:11, Dabur Chyawanprash @127 | `amzn.to/4AVnPxM` → B0BGNXG9NW | Duplicate of #16936. The post price is location-locked. **DB repriced** to the national price |
| Dealzone 17:12, Kenstar geyser | `link.amazon/B0d3zotkR` → B07TPWV4ZZ | Duplicate of #18007, same price |
| CoolzTricks 17:01 | n/a | Skip: Amazon Now loot |
| Dealzone 17:00, Dennis Lingo | n/a | Skip: category post |
| SB Loots 17:27 | n/a | Skip: Myntra category links |
| RichDeals 17:09 | n/a | Skip: our own channel |
| All other groups | n/a | Unchanged, already handled |

## Shortlinks and PDP verification

Every ASIN came from the resolved `/dp/` URL, not from the shortlink code. PDPs were read through a same-origin fetch in logged-in tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- M.R.P.: the `#centerCol` M.R.P. line
- stock: `#availability` plus add-to-cart
- image: `#landingImage[data-old-hires]` / first `"hiRes"` match, HEAD 200. The `colorImages` 'initial' regex returned null on these PDPs, so it was not used.

| ASIN | Product | Post | PDP | M.R.P. | Off | Stock | Verdict |
|---|---|---|---|---|---|---|---|
| B0DC68FGXS | Amazon Brand Symbol thermal wear set for men (top + bottom), White | ₹699 | ₹699 | ₹1,999 | 65% | In stock, add-to-cart present | **New** #18011 |
| B0HJCRG71X | Self-adhesive heel grip liner cushion inserts, 2 pairs, Black | ₹205 | ₹205 | ₹1,100 | 81% | In stock, add-to-cart present | **New** #18012 |
| B0F1TV315H | Ceramic bowl set of 2, 150 ml each, Ivory White | ₹325 | ₹325 | ₹1,199 | 73% | In stock, add-to-cart present | **New** #18013 |
| B0BGNXG9NW | Dabur Chyawanprash Awaleha 900 g, jaggery, no added sugar | ₹127 (Hyderabad only) | ₹276 | ₹450 | 39% | In stock, add-to-cart present | Duplicate of #16936 (DB ₹292). **DB repriced to ₹276** |
| B07TPWV4ZZ | Kenstar Jacuzzi Neo 5.5 L instant water heater | ₹3,099 | ₹3,099 | ₹7,990 | 61% | In stock | Duplicate of #18007, no change |

Before the push, the 3 new ASINs were checked against the prod DB by `productId`, slug substring and affiliateUrl substring (catches null-pid legacy rows): 0 matches. The push script's ₹ guard passed: every ₹ figure equals the price or the M.R.P. Affiliate links are `https://www.amazon.in/dp/<ASIN>?tag=ashoksachdev-21`, with the source tags stripped.

## Reprice of #16936

Done with `prisma.deal.update` plus `priceHistory.create({dealId:16936, price:276})`.

- Price, `discountPct`, title, description and howTo all now read ₹276 / ₹450 / 39% off. The ₹ guard returned 276, 276, 276, 450.
- The slug is unchanged (`dabur-chyawanprash-awaleha-900g-with-jaggery-no-added-sugar-b0bgnxg9nw`), and the status is LIVE. The prod page returns 200.

## Seen list

`data/tg-multi-seen.json` gained entries for 5 shortlinks (each stored as the full URL and as its code) and 3 ASINs. B0BGNXG9NW and B07TPWV4ZZ were already present. The list now holds 6,165 entries.

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 7 urls` |
| Prod pages | The Symbol, heel grip, ceramic bowl and Dabur pages all returned 200 |
| Sitemap | ISR (30 min). These rows fall outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the changes immediately |

## CEO audit (about 17:47 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.19s, `/offers` 0.08s, `/blog` 0.54s, `/sitemap.xml` 0.08s, `/feed.xml` 0.09s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,390 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #18013 (1 min old, this tick) | OK |
| Broadcast cursor | 18010 against a DB max of 18013. The gap is the 3 rows just pushed, and the external broadcast cron picks them up on its next run | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers few cards | Carried |
