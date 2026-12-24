# SEO-GROWTH 2026-12-24a (~15:55 IST) — slot B, CTR fix

**Finding: blog posts are starting to rank on page 1.** GSC 28d: posts now sit at position 1-3 for exact buyer queries, with 0 clicks.
90d page data is still dominated by deal pages from the 09-24→28 Merchant Listings test, so I acted on 28d only.

GSC 28d, top pages: `/` 51 impr pos 41 · `/stores/flipkart` 20 impr pos 65 · **pressure-cooker post 13 impr pos 1.0** ·
`/freebies` 12 pos 63 · free-samples guide 8 pos 40 · `/guides` 6 pos 4 · **thermal post 5 pos 2.6**.

Rewrote seoTitle/seoDesc to match the query Google already ranks us for. The body copy already supports both; no new claims.

| Post | Query (pos) | Old seoTitle | New seoTitle | seoDesc |
|---|---|---|---|---|
| aluminium-vs-hard-anodised-vs-steel-pressure-cooker-india | "hard anodised pressure cooker vs stainless steel" (1.0), 4 variants | Aluminium vs Hard Anodised vs Steel Pressure Cooker | Hard Anodised vs Stainless Steel Pressure Cooker (India) | 154 chars, answer-first verdict |
| thermal-innerwear-size-guide-snug-vs-loose-fit-india | "thermal wear size chart india" (1.0), "thermal size chart for women" (1.0) | Thermal Innerwear Size Guide India: Snug vs Loose Fit | Thermal Wear Size Guide India: How to Measure and Fit | 157 chars, how to measure |

The thermal post was NOT renamed "size chart": the body has no brand chart, so the title says "size guide, how to measure".
Skipped: blue-light post (one generic "anti glare" query, 2 impr); `/stores/flipkart` and `/freebies` (a position problem at 63-65, not CTR).

Shipped: DB update, nginx cache purged for the 2 URLs (bare URL verified showing the new `<title>`), IndexNow HTTP 200. No code change, no deploy.

Next for slot A: the free-samples guide (pos 40) and running-shoes-under-1500 (pos 34-37) are the nearest striking-distance pages.
