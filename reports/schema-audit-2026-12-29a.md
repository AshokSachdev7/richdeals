# SCHEMA-AUDIT 2026-12-29a (04:41 IST), report only

246 live URLs: 12 hubs, 176 deals, 58 blog posts. The deals are the 100 GSC pins (84 live and indexable, 16 expired and noindex), 16 more indexable live deals, and 60 other live noindex deals. All 100 indexable live deals are covered. No fixes were made.

"Visible" means page text with head, scripts, styles and comments removed.

## Results

| Group | URLs | Types besides Organization, WebSite | Result |
|---|---|---|---|
| Hubs | 12 | BreadcrumbList with CollectionPage or ItemList; FAQPage on store pages; `/` has ItemList only | OK |
| Deals | 176 | Product, BreadcrumbList, FAQPage | OK, 0 flagged |
| Posts | 58 | Article, BreadcrumbList, FAQPage; HowTo on 13, ItemList on 2 | 4 posts with Low findings |

## Checks passed

- Price: schema price = database price = visible price on all 176 deals.
- Offer, FAQPage and BreadcrumbList: no failure on any deal.
- Article: present on all 58 posts. The 58 images checked in the main run printed no failure.
- Blog headings: 247 headings carry a price and 40 are tied to one deal. The 8 mismatches listed are budget ranges ("Above ₹1,500"), not price claims.
- Checker self-test: every tampered copy shown was caught (breadcrumb position, hidden FAQ question, wrong price). The output was cut, so the exact number of tampered pages was not recorded.

## Findings

1. **Low.** In 3 posts the last FAQ answer in the schema runs on into the `---` divider and the closing paragraph. The text is visible on the page, so nothing is hidden. Fix: stop FAQ extraction at `---`.
   - `/blog/kids-kick-scooter-2-wheel-vs-3-wheel-by-age`
   - `/blog/are-free-sample-sites-real-or-scam-india-2026`
   - `/blog/free-face-wash-cleanser-samples-india-2026`
2. **Low.** `/blog/jio-balance-check-ussd-code-india-2026`: HowTo steps keep the markdown escape `\*333#`, while the page shows `*333#`. Fix: unescape in the HowTo builder.
3. **Info.** ItemList entries have no URL in `/blog/best-laptop-backpacks-under-1500-india-2026` and `/blog/best-coupon-sites-in-india-2026`.
4. **Info.** FAQPage and HowTo give no Google rich results. Keep them, no action.

From 28a: the tyre inflator and air fryer heading mismatches no longer appear in the heading check. Body text was not checked separately.

`/blog/best-smartwatches-under-3000-india-2026` redirects to the merged post, as intended.

Next `priceValidUntil` dates on the 100 indexable live deals: 1 on 3 January 2027 (Larah Red Iris dinner set), 13 on 7 January, 81 on 9 January, 4 on 10 January, 1 on 11 January.
