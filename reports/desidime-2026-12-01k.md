# DESIDIME-INGEST tick: 2026-12-01k (about 20:30 IST)

**Result:** **3 new deals LIVE** (#18186–#18188, all Amazon) and **1 reprice** (#2199). The bulk push returned `201 count 3`, all created. IndexNow returned **HTTP 200 for 7 urls** (3 new + 1 repriced slug, plus 3 hubs). Prod spot-check: the atomberg, Adofys and Gigabyte pages return 200.

## Stage 1 (cards only)

| Step | Result |
|---|---|
| Discover | 35 cards from `/new` plus the homepage |
| JUNK / GROCERY / other-store filter | 9 dropped |
| `visit.desidime.com` resolved | 18 |
| No ld+json | PARK DANIEL aloe gel (Digihaat), LG 32L microwave (Croma) |
| Price drift | TCL 65" QLED, OPPO K14 Plus, Motorola g37 power, Haier 358L fridge, BOLDFIT swim cap (Myntra), Acer Aspire 3 |
| Out of stock | ViewSonic 27" monitor |
| Rejected in last 24 h | Mivi H880, Mivi Sonic 800, Year-End Card Check |

## Pushed (3)

| # | Deal | ASIN | Price | MRP (off) |
|---|---|---|---|---|
| 18186 | atomberg Renesa 400 mm BLDC pedestal fan with remote | `B09T757FCS` | ₹3,599 | ₹6,140 (41%) |
| 18187 | Aqueria anti-dandruff shampoo 875 ml | `B0HM87GFP5` | ₹164 | ₹1,499 (89%) |
| 18188 | Adofys waterproof dive housing, GoPro Hero 9–13 | `B0941833RB` | ₹845 | ₹2,899 (71%) |

- **Verify:** every price read in the logged-in Playwright Amazon tab: `.a-price-whole` in `#corePriceDisplay`, `.basisPrice` MRP, `#availability`, add to cart present. Adofys PDP said "Only 1 left in stock"; the copy says so.
- **Affiliate:** `/dp/<ASIN>?tag=ashoksachdev-21` on all 3.
- **Dedup:** `productId`, `affiliateUrl` containing the ASIN, and slug containing the lowercase ASIN (covers legacy null-pid rows): 0 hits.
- **Image:** `m.media-amazon.com` hiRes; dry run HEAD 200 for all 3.
- **₹ guard:** every ₹ equals price or MRP (script-enforced). Ids read back from the DB.

## Repriced (1)

| # | Deal | Was | Now |
|---|---|---|---|
| 2199 | Gigabyte H610M H V2 motherboard (`B0CSPH8LPR`) | ₹4,999 / ₹9,999 (50%) | ₹4,799 / ₹15,200 (68% off) |

- Title, description and 3 how-to steps rewritten from PDP facts. `PriceHistory` row written (#18888). Slug and affiliate URL unchanged.

## Repost re-verified (no change)

| # | Deal | PDP / DB |
|---|---|---|
| 18184 | Rupa Jon vest, pack of 3 (`B01N286YMM`) | ₹799 / ₹1,170, already correct (card's ₹225 wrong) |

## Rejected

| Candidate | Reason |
|---|---|
| Havells REO BLDC 1200 mm fan (`B0GGRZQBQ3`) | Price drift: card ₹2,300 vs PDP ₹2,690 (₹2,440 after ₹250 coupon) |

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (4 slugs): **HTTP 200, 7 urls** |
| Sitemap | ISR, at most 30 min stale. These deals are outside the top-100 index set, so noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,565 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18188 (this tick); cursor 18185. External cron picks up #18186–#18188 next runs | OK |
| Posts | 519, 0 coverless. 12-01 IST = 2, meets the rule | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- IFS redirector dead in ingest 12-01j (3 of 3). The thumb-id fallback covers Amazon only; Flipkart cards are lost while it is down.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry. Watch.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
