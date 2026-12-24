# SCHEMA-AUDIT 2026-12-25a (~04:40 IST) — report only

10 URLs fetched from prod; every `application/ld+json` block was parsed and validated (claude-seo:seo-schema rules).

| URL | Types | Result |
|---|---|---|
| / | Organization, WebSite, ItemList | OK |
| /offers | Organization, WebSite, BreadcrumbList, CollectionPage | OK |
| /cookwell-bullet-mixer-grinder-3-jars-b0h2pt11ly | Organization, WebSite, Product, BreadcrumbList, FAQPage | OK |
| /larah-by-borosil-red-iris-opalware-dinner-set-b0c7mhhf96 | Organization, WebSite, Product, BreadcrumbList, FAQPage | OK |
| /havells-1000w-foldable-hair-dryer-599-B0GS5B | Organization, WebSite, Product, BreadcrumbList, FAQPage | OK |
| /zebronics-wireless-mouse-2-4ghz-3200-dpi-b0ff4xbm5n | Organization, WebSite, Product, BreadcrumbList, FAQPage | OK |
| /lenovo-v15-intel-core-i5-13420h-… | Organization, WebSite, Product, BreadcrumbList, FAQPage | OK |
| /blog/wired-vs-wireless-doorbell-which-to-buy-india-2026 | Organization, WebSite, Article, BreadcrumbList, FAQPage | OK |
| /blog/tower-fan-vs-pedestal-fan-which-to-buy-india-2026 | Organization, WebSite, Article, BreadcrumbList, FAQPage | OK |
| /blog/honeycomb-vs-wood-wool-cooling-pad-air-cooler-which-to-buy-india | Organization, WebSite, Article, BreadcrumbList, FAQPage | OK |

Checks per type:
- **Product/Offer** (5 top-100 deals): name, image, Offer present; `price` = DB price; `priceCurrency` INR;
  `priceValidUntil` present and in the future; availability set; and the schema price appears in the visible copy (₹ en-IN).
- **FAQPage**: non-empty, and every question's text is visible on the page (Google's visible-match requirement).
- **BreadcrumbList**: items present.
- **Article** (3 newest posts): headline (≤110), image, datePublished, author present.
- No JSON parse errors.

**0 issues, nothing to fix.** Yesterday's title-price and how-to fixes held; the top-100 PriceHistory refresh keeps `priceValidUntil` valid.
