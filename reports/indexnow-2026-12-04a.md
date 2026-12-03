# INDEXNOW tick — 2026-12-04a (~01:18 IST)

**Result:** 49 new + 5 repriced deals + 2 posts (6h window) → IndexNow **HTTP 200, 59 URLs** (56 slugs + `/`, `/offers`, `/sitemap.xml`). Prod 6/6 200, 0 rot.

## Slugs pinged

- **New deals (49, #18302–#18350):** IFS 12-04a batch #18334–#18350 (17: Mario masking tape ×2, Toy Cloud Lamborghini, Lexton fairy lights, ImTheBest cricket ball, Crackles microscope, Athom towel, SignoraWare bottle + spice shaker, Puma tee, weather station, TECHNOVIEW projector, GADGETS WRAP stickers, Kixx oil, Enakshi milk pan, BUILDSKILL ladder, Swiztek fans) + 32 earlier ingest / DesiDime / TG pushes (Thermaltake CT120 + View 270, Ant Esports EVO 360, ZOTAC bundle, Lacoste LC33 ×2, Imagimake Mapology, Intellilens gaming glasses, Studds Crest Eco, Just Herbs lipstick, ONNO bulb, Selzer dip, …).
- **Repriced (5, PriceHistory `postedAt` in window):** #5849 Maharaja Whiteline mixer · #8941 Bosch 335L Max Flex · #12558 BoxJoy shoe rack · #15689 Bosch 368L · #16652 Just Herbs foundation.
- **Posts (2):** `blog/otg-vs-convection-microwave-vs-air-fryer-india` (#655) · `blog/do-blue-light-glasses-work-blue-cut-vs-anti-glare-india` (#656).
- **Hubs (auto, slug mode):** `/`, `/offers`, `/sitemap.xml`.

Re-pings of slugs already pinged by their own ticks are harmless (IndexNow dedups).

## CEO audit (~01:16 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,727 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18350, ~8 min old | OK |
| Posts | 524, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 12-01..12-03 = 2 each; 12-04 = 1 (#656) | OK (#2 due later today) |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice top-100 pins with PriceHistory rows: 4 cross 7d on 12-05, 82 on 12-06.**
- IFS redirector dead; thumb-id fallback Amazon-only.
- ~6 of 13 Telegram groups active.
- DesiDime Flipkart `/a/p/b?pid=` URLs nulled by `affiliate()`.
- #2012 broken Flipkart URL (un-pinned, noindex).
- Prod no REVALIDATE_SECRET — credentials, owner's call.
