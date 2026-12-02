# SEO-AUDIT-FIX daily tick: 2026-12-02 (about 06:05 IST)

**Result:** **0 defects, 0 fixes.** The full-site audit is clean across all page types. All 100 top-100 pins are LIVE, indexable, self-canonical, in the sitemap, and their Offer price matches the DB. No code or data changed, so there was no build, deploy or IndexNow ping.

## Page audit (prod, 51 pages)

| Surface | Checked | Result |
|---|---|---|
| Hubs | 12 | Title/description length, canonical, single H1, og:image, JSON-LD all OK |
| Stores | 8 | OK. `/stores/pedigree` and `/stores/cred` serve `noindex, follow` because they have 0 LIVE deals (by design) |
| Categories | 12 | OK |
| Deal pages | 6 top-click + 6 newest | Product + BreadcrumbList + FAQPage on all. `/out` links carry `sponsored nofollow`. 11 are `noindex, follow` because they are outside the top-100 (by design), including the newest deal #18250 |
| Posts | 7 newest | Article + BreadcrumbList, alt text present, canonical OK |
| Sitemap | Index + 3 children | 675 URLs (502 blog, 100 deals, rest pages), 0 duplicates, newest post included |
| `robots.txt` | 16 UA blocks | Sitemap line present, AI crawlers (GPTBot etc.) allowed |
| `llms.txt` / `llms-full.txt` | 2 | 200, 17,382 B / 40,162 B |
| All posts (DB sweep) | 520 | 0 coverless, 0 bad seoTitle or seoDesc length, 0 empty alt. The seoTitle shared by #340 and #300 is not a defect: #340 308-redirects to #300 |
| Post internal links | 1,845 unique / 3,534 references | 0 dead |

## Top-100 index set

| Check | Result |
|---|---|
| Prod `/api/deals/top-indexable` | 100 |
| In the deals sitemap child | 100 / 100 |
| Page check (200, no `noindex`, self-canonical, Offer = DB price, `priceValidUntil` more than 7 days out, DB LIVE) | 100 / 100 |
| Earliest pin `priceValidUntil` | 12-12 (SCHEMA-AUDIT 12-02), so the oldest price check is 11-28, 4 days old. None past the 5-day line |

## Info (no action)

- Some posts carry `HowTo` JSON-LD next to Article/FAQPage (for example `/blog/moka-pot-vs-capsule-vs-espresso-machine-india`). Google removed HowTo rich results in 2023 and FAQ rich results on 2026-05-07. Both blocks are valid and harmless. They stay because answer engines still read them.

## Freshness

| Check | Result |
|---|---|
| IndexNow | n/a, no URL changed this tick |
| Sitemap | No change (same 100 pins); ISR, at most 30 min stale |
| `llms.txt` | `force-dynamic`, so it is current on every request |

## CEO audit (about 06:05 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.14s, `/offers` 0.11s, `/blog` 0.50s, `/sitemap.xml` 0.06s, `/feed.xml` 0.09s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,627 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18250 (desidime 12-02c, overnight lull) | OK |
| Posts | 520, 0 coverless, 0 SEO-less. 12-01 IST = 2. 12-02 IST = 1 at 06:04 IST; CONTENT-SEO fires at about 06:39 IST | OK |
| Crons | 9 / 9 (SITEMON 12-02f) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- 82 top-100 pins reach 7 days of `priceValidUntil` on 12-06. Reprice them with PriceHistory rows before then.
- The IFS redirector is dead (12-01k through 12-02c). The thumb-id fallback finds Amazon only, so Flipkart cards are lost.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- Tooling: the `reticle` MCP server failed to connect this session. It is not used by any cron.
