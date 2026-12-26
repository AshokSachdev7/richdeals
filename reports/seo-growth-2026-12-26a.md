# SEO-GROWTH 2026-12-26a (18:00-19:05 IST) — slot C, internal links

Audit (internal-links-audit.cjs): 576 posts, 558 live. Links in post bodies: 3,914 → 3,917. **0 broken, 0 redirected.** Posts that no other post body links to: 229 → 219. Posts with no link to another post: 231 → 227.

Rendered crawl (internal-links-verify.mjs): 576 posts, 0 errors, 24 posts with no inbound link. That equals 18 redirected + 6 noindex posts, so live orphans = 0 by count. The script prints only 10 names, and those 10 were checked. The crawl ran before the /offers fix below, which touched no post-to-post link.

## 10 contextual links added

| From | To |
|---|---|
| aluminium-vs-hard-anodised-vs-steel-pressure-cooker-india | kadhai-size-guide-20-24-28-cm-litres-per-family-india |
| thermal-innerwear-size-guide-snug-vs-loose-fit-india | woollen-vs-acrylic-vs-fleece-beanie-gloves-socks-india-2026 |
| best-wireless-earbuds-under-2000-india | on-ear-vs-over-ear-headphones-which-to-buy-india |
| do-blue-light-glasses-work-blue-cut-vs-anti-glare-india | polarized-vs-uv400-sunglasses-which-to-buy-india |
| best-trolley-bags-luggage-india | luggage-weighing-scale-worth-it-holiday-flights-india |
| best-study-desks-office-chairs-india | electric-vs-manual-standing-desk-how-to-choose-india |
| best-wireless-mouse-under-500-india-2026 | speed-vs-control-mouse-pad-size-thickness-guide-india |
| best-bluetooth-speakers-under-1500-india-2026 | party-speaker-vs-bluetooth-speaker-new-year-terrace-party-india |
| best-isi-helmets-under-1000-india-2026 | helmet-size-chart-india-how-to-measure-head-mm-cm |
| sweatshirt-vs-hoodie-vs-sweater-which-is-warmest-india | overcoat-buying-guide-india-fabric-fit-length-winter-2026 |

All 10 are visible on the live pages.

## Wrong /offers links fixed (96 posts)

`/offers` is the credit-card and signup page, but 678 body links in 559 posts pointed there, some of them naming a product.

- 41 product-named links → the exact live deal page (13 deals, all HTTP 200; any price in the link text equals our DB price, not re-checked at the merchant).
- 59 "live deals"-type links → `/`, the deals listing.
- 7 links removed, text kept, because no deal matched for certain: Oakcraft cube ×4, Signoraware steel set, DeoDap gift set, Amazon Basics litter box.

`updatedAt` was left unchanged on purpose.

## Open

- 571 `/offers` links remain. 37 say "money offers" and are right. Most of the rest are generic ("offers page" 138, "current offers" 83, "live offers page" 53, "today's offers" 30), and many read like shopping deals. Left alone because the blog rule in CLAUDE.md accepts `/offers`. That rule should name `/` instead.
- The BP-monitor post says MEDTECH BP09N ₹979; our deal says ₹999.
- **Undo data is incomplete.** A re-run of my fix script overwrote the backup of the 96 old bodies. The edits themselves are fine. Old rendered HTML was recovered from page cache for 77 posts, in the session scratchpad only.

## Ship

IndexNow HTTP 200 for the 10 link posts, and HTTP 200 for 124 posts covering the /offers fix (28 more than changed, because the exact list was lost with the backup). No code change, no deploy.

GSC 28 days (11-27 → 12-24): 4 clicks, 242 impressions.
