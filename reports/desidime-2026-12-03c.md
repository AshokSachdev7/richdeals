# DESIDIME-INGEST tick: 2026-12-03c (about 06:29 IST)

**Result:** **0 pushed, 0 fresh.** 7 cards were already in the DB and 8 were rejected within the last 24h. No bulk POST was made and no IndexNow ping was sent, because nothing was pushed.

## Stage 1

`node scripts/ingest-desidime.mjs` (cards only, `/new` + homepage).

| Step | Count |
|---|---|
| Cards discovered | 31 |
| Junk / grocery / other-store dropped | 16 |
| Product-resolved | 15 |
| Already in DB (pid dedup) | 7 |
| Rejected within 24h (`dd-rejected.json`) | 8 |
| Fresh | **0** |

## Dups (already LIVE)

| Store | ID | ₹ | Title |
|---|---|---|---|
| Amazon | B0GNMF2331 | 699 | Consistent Voltedge 450W PSU |
| Amazon | B09P3ZFTXG | 1,050 | KENT Crisp Pop Up Toaster 750W |
| Amazon | B0DXKRJLL9 | 285 | Dollar Mens Cotton Rich Boxer (Pack of 3) |
| Myntra | 34409825 | 249 | Perfume |
| Myntra | 42954256 | 300 | Snitch perfume |
| Amazon | B0DT9MTD29 | 2,999 | Livzing Study Table with Storage |
| Amazon | B09V5KKSTN | 1,147 | AGARO Car Vacuum Cleaner |

All 7 were pushed earlier today (12-03a/12-03b). Their prices on the cards match the DB, so no re-verify was needed.

## Skipped (rejected within 24h)

Magicpin game promo, Instamart Skore massager, Flipkart MSI 27" (bank-card price), Ajio zip jacket, Flipkart Cult walking pad, Amazon PROTOUCH device, X card-check promo, Instamart Senco silver (card offer).

## Freshness

| Check | Result |
|---|---|
| IndexNow | Not pinged: 0 pushed |
| Sitemap / `llms.txt` | No change |

## CEO audit (about 06:29 IST)

| Check | Value | Status |
|---|---|---|
| Prod | 6/6 endpoints return 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,663 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18286 / 18286 (caught up) | OK |
| Posts | 521, 0 coverless, 0 seo-less. 12-01 = 2, 12-02 = 2, 12-03 IST = 0 so far; CONTENT-SEO fires at 06:39 IST | OK (not due) |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins with PriceHistory rows: 4 pins cross 7 days on 12-05, 82 more on 12-06.**
- IFS deal-ingest 12-03a is still owed (the IFS cron runs at 06:53 IST).
- IFS redirector is flapping. The thumb-id fallback only finds Amazon.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`.
- #2012: broken Flipkart URL (un-pinned, noindex).
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
