# Traffic / penalty check — 2026-12-24

## Verdict: NO penalty
- GSC Manual actions: **No issues detected**
- GSC Security issues: **No issues detected**
- Technical: `/`, robots, sitemap, /blog, /guides all 200; homepage `index, follow`; canonical OK.

## Real numbers (GSC, weekly)
- Since Oct: ~25–60 impressions/WEEK, 0–2 clicks. Last 14 days: 2–16 impr/day.
- Only two spikes ever: 07-26→30 (free-samples honeymoon) and 09-21→28
  (MERCHANT_LISTINGS test, 306 clicks) — both Google tests, then pulled.
- Indexed **364**, not indexed **1.41k**: noindex 561 (by design), crawled–not indexed **355**,
  discovered–not indexed 363, robots 59 (/api/out, correct), 404 **33**, redirect 36, 5xx 1.

## Root causes
1. **Backlinks = 1** (GSC Links: medium.com only). Zero authority → Google indexes but won't rank.
   This is the #1 cause and no on-page fix replaces it.
2. **Quality/scale signal**: 570 AI-cadence posts in 5 months on a domain with 1 link.
   355 pages "crawled – currently not indexed" = Google saw them and declined.
   Includes off-niche YMYL (loans, insurance, investing, jobs) with zero finance E-E-A-T.
3. **33 deal URLs 404**: bulk upsert renamed slugs; Google kept crawling old ones.

## Fixed today (commit a0426881, deployed, verified on prod)
- Old/renamed deal slugs now **308 → live URL** (unique ASIN-tail or 4-word-prefix match;
  ambiguous/bogus still 404). Verified livon / induction cooktop / toaster → 308.
- 6 YMYL posts → `noindex, follow` + removed from sitemap.
- blogger agent: no more YMYL/off-niche topics.
- GSC 404 bucket: **Validate fix started**. IndexNow pinged (HTTP 200).

## What actually moves traffic now (priority)
1. **Backlinks** — the lever. Free: Indian deal/coupon directories, Product Hunt-style listings,
   guest posts on Indian shopping/tech blogs, HARO-type quotes, Pinterest pins of deal images,
   Telegram channel → site. Needs the owner for any account/outside posting.
2. **Cut blog cadence to quality**: 1 strong post/day on buyer queries (product X vs Y, best X under ₹Y
   for a NEW item) beats 3 thin ones. Merge near-dup clusters ([[dup-slug-thin-content]]).
3. Keep Request indexing (10/day) on the best guides.
4. Deal pages at pos 1–3 for long-tail product queries are the proven surface — keep top-100
   prices fresh (stale Offer price = demotion).
