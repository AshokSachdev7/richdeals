# DesiDime 2026-12-09j (~19:15 IST)

**Result: 6 new deals pushed LIVE (bulk 201, count 6) and 3 live rows repriced. IndexNow returned HTTP 200 for 12 urls.**

This is the first real DesiDime run since the deferrals (12-09d through 12-09i).

## Stage 1

- 37 cards discovered; 14 were junk or other-store (spin-and-win, an app link, 2 category-hub visits, among others).
- 17 resolved to a product. 3 were already in the DB, and 0 were rejected in the last 24h.
- The script itself skipped 5: Lifelong hand blender (out of stock), plus Hamaramall, Ajio sale hub, Nykaa Fashion and the "card check" post (all no ld+json).

## Verified and pushed (6)

| Store | Item | Price / M.R.P. | How verified |
|---|---|---|---|
| Amazon | Crocs Unisex Off Grid Clog (B0C8CTCSMZ) | ₹2,472 / ₹5,495 | PDP, add-to-cart present |
| Amazon | UAG kickstand case for Surface Pro 12/11/10/9 (B0BHDM99D5) | ₹5,489 / ₹20,999 | PDP, add-to-cart present |
| Amazon | Lavie Marma crossbody sling (B08LHWWDVC) | ₹835 / ₹2,999 | PDP, add-to-cart present |
| Amazon | Clapbox practice pad / snare stand (B0F99Y7XCM) | ₹1,299 / ₹7,299 | PDP; image via data-a-dynamic-image (no hiRes) |
| Flipkart | SINGER Nutri Blender 500 W (HBLHK8CPYG6ZQRTF) | ₹1,701 / ₹6,690 | In-tab ld+json, InStock |
| Flipkart | SINGER Blend X 300 W hand blender (HBLGGDXFHZDPRZSJ) | ₹1,196 / ₹1,850 | In-tab ld+json, InStock |

The Clapbox stand was skipped in IFS 12-09j for having no hiRes image. It recovered here through the `data-a-dynamic-image` fallback.

## Repriced (dedup hits, re-verified on the PDP, PriceHistory rows written)

- **#15171 Portronics SoundDrum 1:** ₹937 → **₹999** / ₹2,499.
- **#15059 Beetel Volte PB20 20000mAh:** ₹890 → **₹990** / ₹4,999.
- **#10263 MILTON Oscar 1 L ×6:** ₹199 → **₹153** / ₹270.

## Rejected (added to the dd-rejected 24h skip)

- **Dell KB216 keyboard (B00ZYLMQH0):** PDP ₹599 vs DesiDime ₹507, a drift.
- **Fytika Let It Glow collagen (B0CDWFPTND):** supplement, skipped.
- **ZEROHARM nano curcumin tablets (B09KV9CBRR):** supplement, skipped.

## Scripts

- `apps/api/_dd1209j-push.mjs`
- `apps/api/_dd1209j-reprice.cjs`

## CEO audit

| Check | Value |
|---|---|
| Prod | 6/6 200 |
| LIVE / EXPIRED | 17,983 / 489 |
| Null price / null image | 0 / 0 |
| New deal pages | 6/6 200 |
