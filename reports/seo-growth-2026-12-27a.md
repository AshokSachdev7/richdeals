# SEO-GROWTH 2026-12-27a (00:49 IST) — slot A, striking distance

## GSC finding (28 days, 11-27 → 12-24)

- 4 clicks and 242 impressions by page; 60 page×query rows.
- **No query met the slot filter (position 5–30 with at least 3 impressions).** The three pages below were picked by page-level position instead, so this is preparation, not a page-one push.

| Page | Impressions | Avg position | Main query |
|---|---|---|---|
| student-discounts-online-shopping-india | 6 | 20.0 | free products for students in india (pos 68) |
| boat-vs-noise-earbuds-india-2026 | 5 | 27.8 | boat vs noise which is better (pos 59.5) |
| best-running-shoes-under-1500-india | 7 | 37.1 | running shoes under 1500 (pos 34.6) |

## Page changes

| Page | Change |
|---|---|
| student | New title "Student Discounts & Free Products for Students in India"; new H2 and FAQ on free products (GitHub Student Developer Pack). Removed the unsupported "4-8%" education discount and the claim of an Amazon Prime student plan; now describes the age-based Prime Youth Offer. |
| boat-vs-noise | New title "boAt vs Noise: Which Is Better for Earbuds in 2026?". Most of the body rewritten around a table of seven models. Removed unsupported claims about co-ownership, battery, service centres and touch controls. |
| running-shoes | New H2 with a table of five in-stock pairs, plus a "which is the best" FAQ. The text says we have not worn them. Title was already an exact match, so unchanged. |
| trolley bags, airline-safe cabin bags | Removed Vistara (merged into Air India, Nov 2024); removed two dead product mentions from the trolley post. |
| 5 other posts | Softened wording that called the study desk a rare discount, now that it is ₹13,999. Removed some dead product links. |

## Stale prices corrected

- 13 live deals repriced with PriceHistory rows, and the boAt Rockerz 261 Pro relisted at ₹543.
- 6 deals expired: Aristocrat Comet set, Studds Raider, Portronics 60W cable, VAAYU laptop table, boAt Airdopes 219, boAt Airdopes 141 Elite. None are in the pinned top 100.
- 34 posts carried old prices for three deals (Rockerz ₹699 → ₹543, study desk ₹9,192 → ₹13,999, bookshelf ₹1,868 → ₹2,658). All corrected.

## Cache problem found

After the edits and a cache purge, live pages still showed the old text. Next.js serves one stale copy after its 300-second window, and nginx then stores that copy. Fix used: request each page with `?cb=`, wait 15 seconds, purge nginx, then check the bare URL. All 40 changed posts were checked this way and none matched the old-text patterns. Earlier ticks that only purged may have left some posts stale.

## Ship

- IndexNow: HTTP 200 for 40 blog URLs, sent again after the cache fix (see terminal), and HTTP 200 for 23 deal URLs (20 deals + 3 hubs).
- Content only, no deploy.

## Open

- Expired deals still linked in other posts: Mivi Fort Q18 (many), Type-C 60W cable (at least coupon-code-not-working-fixes).
- Stale prices in other posts: Aristocrat ₹5,043 (about 5), Studds ₹873 (about 4), Kobo ₹368 (about 3).
- About 570 generic `/offers` links in blog posts; 11 posts without an answer-first lead.
- Older live deals drift a lot in price; the study desk had been wrong since July.
- The limit on rankings is still authority: one known backlink. These edits will not move positions 34–68 to page one alone.
