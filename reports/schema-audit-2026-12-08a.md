# SCHEMA-AUDIT 2026-12-08a (~04:45 IST). Report only, no changes made

**Verdict: all structured data is valid. There is one time-bound risk: 52 of the top-100 Offers lose `priceValidUntil` between 12-12 and 12-14 unless they are re-verified.**

**Method:** a scripted fetch of prod HTML, parsing every `application/ld+json` block (`apps/api/_schema1208.cjs`).

- **Deal pages** were checked for:
  - Product present
  - `offers.price` = DB price = visible ₹ on the page
  - INR currency
  - `priceValidUntil` present and in the future on LIVE deals
  - InStock availability
  - image
  - BreadcrumbList and FAQPage present
  - each FAQ question also visible in the page copy
- **Posts** were checked for an Article block (headline ≤110 characters, datePublished, image, author) plus BreadcrumbList and FAQPage.
- The `claude-seo:seo-schema` skill was not loaded, to save session context; the script runs the same checks deterministically.

## Hubs

| URL | HTTP | JSON-LD types | Status |
|---|---|---|---|
| `/` | 200 | Organization, WebSite, ItemList | OK |
| `/offers` | 200 | Organization, WebSite, BreadcrumbList, CollectionPage | OK |
| `/blog` | 200 | Organization, WebSite, BreadcrumbList, CollectionPage | OK |
| `/stores/amazon` | 200 | Organization, WebSite, ItemList, BreadcrumbList, FAQPage | OK |

All JSON parsed with no errors.

## Top-100 pinned deal pages (`/api/deals/top-indexable`)

- **100/100 pass every structural check:**
  - Product, image, Offer, Breadcrumb and FAQPage are present.
  - FAQ copy is visible on the page.
  - `offers.price` matches the DB.
  - The visible ₹ matches.
  - Currency is INR.
  - Availability is InStock.
  - `priceValidUntil` is in the future on all 100.
- **Freshness, 49 clean and 51 under 7 days:**
  - 51 pages have `priceValidUntil` 4–6 days out.
  - A full DB read of each pin's last price check puts 52 in the risk set: 1 on 11-28, 37 on 11-29, 13 on 11-30 and 1 on 12-01. The other 48 were re-checked on 12-06 and are safe until 12-20.
  - So the 52 last-checked 11-28 to 12-01 drop `priceValidUntil` on **12-12 to 12-15**. When that happens, Google removes the price-validity date from the Offer. GSC history showed that stale Offer data costs these money pages their merchant-surface position.
  - **Recommendation:** re-verify those 52 against their PDPs (PriceHistory row + copy) by about 12-11. Suggested owner: the SEO-AUDIT-FIX daily tick (05:58), or a dedicated reprice pass. This audit made no changes.

## Newest 6 LIVE deals (#18573–#18578)

All 6 pass: Product, Offer price = DB = visible ₹, INR, `priceValidUntil` about 14 days out, InStock, image, Breadcrumb, FAQPage visible.

## Newest 3 posts

| Post | JSON-LD types | Article checks |
|---|---|---|
| thermal-innerwear-size-guide-snug-vs-loose-fit-india | Article, BreadcrumbList, FAQPage (+ Organization, WebSite) | OK: headline ≤110, datePublished, image, author |
| geyser-mcb-rating-16a-vs-20a-vs-32a-which-amp-india | same | OK |
| how-to-iron-woollen-sweater-shawl-jacket-steam-iron-india | same | OK |

## CEO audit

Unchanged since sitemon 12-08e and ifs 12-08c:

- Prod 6/6 200.
- 0 PENDING, 0 null price or image.
- Newest deal #18578.
- Posts 533 (12-08 IST = 2), 0 coverless, 0 without SEO fields.
- Cursor caught up.
- 10/10 crons.
