# SEO-GROWTH 2026-12-25a (00:49 IST) — slot A, striking distance

GSC 28d page×query: only **59 rows** site-wide (thin data, about 1 backlink). Filter pos 4.5–30 with ≥2 impressions gives exactly one row:

| Page | Query | Impr | Pos |
|---|---|---|---|
| /blog/how-to-get-free-samples-freebies-india | freebies india | 2 | 14.5 |

Google ranks the **head guide** for "freebies india", not the satellite `/blog/freebies-in-india-2026`, so the head was strengthened
(the consolidation rule from gsc-winner-page). The satellite was not touched.

| Field | Before | After |
|---|---|---|
| seoTitle | Free Samples in India (2026): Real Sites + Scam Check | **Free Samples & Freebies India 2026: Real Sites + Scam Check** (59) |
| seoDesc | "Get real free samples in India (2026): …" | "Free samples and freebies in India (2026): …" (153) |
| FAQ | 8 Qs | + "What freebies can I get in India?". Every named source is already in the body (PgTry, Smytten, Samplr, Try and Review, Nykaa GWP, verified Instagram/Facebook drives); it links the satellite. |

A guard checked that every fact is already in the body, the lengths are within limits, and the edit is idempotent. The FAQPage schema picks up the new `###` Q.
Shipped: DB update, nginx cache purged, bare URL verified (new `<title>`, new FAQ present), IndexNow HTTP 200. No code change.

Note: everything else in GSC 28d is position 35-100. Until authority grows (backlinks, see 12-24c), slot A will have 0-2 candidates per run.
