# DESIDIME-INGEST tick: 2026-12-02b (about 02:30 IST)

**Result:** **3 new deals LIVE** (#18247–#18249, all Amazon). The bulk push returned `201 count 3`, all created. IndexNow returned **HTTP 200 for 6 urls** (3 slugs plus 3 hubs). Prod spot-check: the Razer page returns 200.

## Stage 1

| Step | Result |
|---|---|
| Cards (`/new` + homepage) | 34 |
| Resolved to a merchant URL | 23 |
| Already in the DB | 10 (2 re-verified, see below) |
| Rejected in the last 24 h (`dd-rejected.json`) | 9 |
| Fresh candidates | 4 |

## Pushed (3)

| # | Deal | ID | Price | MRP (off) |
|---|---|---|---|---|
| 18247 | Belkin SoundForm USB-C wired ANC earphones, white | `B0FRSSK19J` | ₹2,199 | ₹3,999 (45%) |
| 18248 | Nike Brasilia 9.5 medium backpack 24 L, black/black/white | `B09NR856YY` | ₹1,397 | ₹2,795 (50%) |
| 18249 | Razer Viper V3 Pro wireless esports mouse, white | `B0CVRTT6L1` | ₹9,999 | ₹25,999 (62%) |

- **Verify:** every ASIN was read in the logged-in Playwright Amazon tab: `.a-price-whole` in `#corePriceDisplay`, `.basisPrice` MRP, `#availability`, add to cart present.
- **Affiliate:** Amazon `/dp/<ASIN>?tag=ashoksachdev-21`. DesiDime's `desidime01-21` tag and `ascsubtag` are stripped.
- **Dedup:** checked right before the push against `productId`, `affiliateUrl` containing the ASIN, and slug containing the lowercase ASIN (covers legacy null-pid rows): 0 hits for all 3.
- **Image:** `m.media-amazon.com`; HEAD 200 for all 3. Razer: the first colorImages key is "Red", so the image was matched to `#landingImage` (White).
- **Copy:** product-page facts only, ₹ guard enforced by the script. Ids were read back from the DB (the bulk response returns null ids).

## Repost re-verified (no change)

| # | Deal | Product page |
|---|---|---|
| 18228 | CELLO toaster | ₹327; the card's ₹196 is post-coupon |
| 10599 | Cello Discovery Pro juicer mixer grinder (`B0FG34VR4L`) | ₹4,999 vs card ₹2,999; DB already carries ₹4,999 / ₹8,995 (repriced in desidime 12-02a) |

## Rejected / skipped

| Candidate | Reason |
|---|---|
| Belkin 10000 mAh power bank (`B0928LVPNW`) | Product page ₹1,499 vs card ₹999, no coupon shown: drift. Added to `dd-rejected.json` |
| Gwalia bhujia, Flipkart Minutes, Hamaramall hair dryer, JioMart Realme Buds, JioMart Tata hing, Motorola g37, ViewSonic 27", Mivi H880, Senco silver (Instamart), X card post | Already in `dd-rejected.json` from an earlier tick (within 24 h), so skipped without a re-check |

## Freshness

| Check | Result |
|---|---|
| IndexNow | `indexnow-ping.mjs` (3 slugs): **HTTP 200, 6 urls** |
| Sitemap | ISR, at most 30 min stale. New deals are outside the top-100 index set, so they are noindex and not in the sitemap, as designed |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,626 / 0 (EXPIRED 473) | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18249 (this tick); cursor 18246. The external cron picks up #18247–#18249 on its next run | OK |
| Posts | 520, 0 coverless, 0 SEO-less. 12-01 IST = 2. 12-02 IST = 1 at 02:32 IST; the next CONTENT-SEO tick (about 06:39 IST) brings it to 2 | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector was dead in 12-01k, 12-01l and 12-02a. The thumb-id fallback finds Amazon products only, so Flipkart cards are lost.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- Tooling: the `reticle` MCP server failed to connect this session. It is not used by any cron.
