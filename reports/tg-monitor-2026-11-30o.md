# TELEGRAM-DEAL-MONITOR tick: 2026-11-30o (about 14:44 IST)

**Result:** **0 new deals, 1 repriced.** The MILTON lunch box is a duplicate of #11694 (LIVE). Its PDP now reads ₹209, so the row was repriced from ₹299 / M.R.P. ₹465 to ₹209 / M.R.P. ₹575 (64% off), and a PriceHistory row was written. The tap and shower cleaner was rejected for price drift (post ₹83, PDP ₹96). The baby jumpsuit post was a search page and was skipped. IndexNow returned **HTTP 200 for 4 urls** (1 slug plus 3 hubs).

## Sources

- Playwright profile `richDeals`, tab 0 on `web.telegram.org/a/`. Playwright was healthy, so the `t.me/s` fallback was not needed.
- One `browser_evaluate` over `.chat-list .ListItem.Chat` read every group's newest post. The CoolzTricks chat opened at its unread anchor, so `.MessageList` was scrolled to the bottom before its recent posts were read.

| Post since the 13:44 tick | Link | Status |
|---|---|---|
| CoolzTricks 14:39, MILTON lunch box with insulated fabric jacket, ₹209 | `amzn.to/4AhNjWk` → B09H357C9M (source tag `al12m17-21`) | Duplicate of #11694, **repriced** |
| CoolzTricks 14:06, tap and shower cleaner, ₹83 | `amzn.to/48NzpiA` → B0FNN6HJBG | Reject: price drift |
| Dealzone 13:48, "Baby Jumpsuit starts at ₹189" | `link.amazon/B05sccv1I` → `/s?` BABYGO brand search | Skip: category page |
| CoolzTricks, "Flipkart BBD & Amazon Sale, join now" | n/a | Skip: promo ad |
| RichDeals, LAKME | n/a | Skip: our own channel |
| All other groups | n/a | Unchanged, already handled |

## Shortlinks and PDP verification

Every ASIN came from the resolved `/dp/` URL, not from the shortlink code. PDPs were read through a same-origin fetch in logged-in tab 1:
- price: `#corePriceDisplay_desktop_feature_div .a-price-whole`
- M.R.P.: the `#centerCol` M.R.P. line
- stock: `#availability` plus add-to-cart

| ASIN | Product | Post | PDP | M.R.P. | Off | Stock | Verdict |
|---|---|---|---|---|---|---|---|
| B09H357C9M | MILTON New Meal Combi Lunch Box, 3 x 280 ml containers + 400 ml tumbler, insulated fabric jacket | ₹209 | ₹209 | ₹575 | 64% | In stock | Duplicate of #11694 (DB ₹299). **Repriced to ₹209** |
| B0FNN6HJBG | A-Zi Clean Tap & Shower Cleaner 300 ml | ₹83 | ₹96 | ₹225 | n/a | In stock, no coupon badge | Reject: price drift of ₹13. The post price is likely after Subscribe & Save or a coupon |

## Reprice of #11694

Done with `prisma.deal.update` plus `priceHistory.create`, so `priceValidUntil` stays valid.

- Price, M.R.P., discount, title, description and howTo all now read ₹209 / ₹575 / 64% off. The ₹ guard passed: the only figures are ₹209, ₹575 and the ₹366 saving.
- The old "4.2 out of 5 stars (1,264 ratings)" sentence was dropped. It was not re-checked this tick, so it was not carried forward.
- The slug is unchanged (`milton-new-meal-combi-lunch-box-with-tumbler-b09h357c9m`), and the status is LIVE. The prod page returns 200.

## Seen list

`data/tg-multi-seen.json` gained 3 shortlinks and 2 ASINs (6,139 entries).

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 4 urls` |
| Prod page | `/milton-new-meal-combi-lunch-box-with-tumbler-b09h357c9m` returned 200 |
| Sitemap | ISR (30 min). #11694 sits outside the top-100 index set by design |
| `llms.txt` | Force-dynamic, carries the new price immediately |

## CEO audit (about 14:47 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.22s, `/offers` 0.10s, `/blog` 0.58s, `/sitemap.xml` 0.06s, `/feed.xml` 0.09s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,372 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17995 (16 min old, desidime 11-30h) | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers few cards | Carried |
