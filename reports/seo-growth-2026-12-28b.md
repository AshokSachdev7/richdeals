# SEO-GROWTH 2026-12-28b (04:25 IST) — slot B, CTR fix

## GSC finding: no title qualified

GSC, 28 days, 28 Nov to 25 Dec: 243 impressions and 4 clicks by page. The slot B filter is at least 20 impressions and CTR under 1%. Only one page meets it, and its title was rewritten yesterday. No title or description was changed.

| Page | Impressions | Position | Why left alone |
|---|---|---|---|
| `/stores/flipkart` | 20 | 64.6 | Rewritten 27 Dec 03:49; GSC does not cover the change yet |
| `/` | 53 | 40.2 | CTR 5.7% (3 clicks) |
| Pressure-cooker post | 15 | 4.7 | Under 20 impressions; title changed 24 Dec |
| `/freebies` | 12 | 62.7 | Under 20 impressions |
| Thermal-wear post | 6 | 2.3 | Under 20 impressions; title changed 24 Dec |

## Fix shipped: blog deal links that opened the credit-card page

`/offers` lists only card, demat, bank, loan and insurance offers. The live deals listing is `/`. Blog posts had 566 links to `/offers`, most of them with deal wording.

- 512 links in 454 posts now go to `/` (one of them to `/freebies`), with the link text adjusted where it said "offers page".
- 47 links to `/offers` remain, all with card or signup wording.
- 7 recharge posts (ids 356, 357, 358, 359, 364, 365, 366) said the offers page lists current recharge and payment-app cashback. It does not, so that clause was removed.
- `updatedAt` was kept as it was, so the sitemap does not claim fresh content.

This is a navigation and accuracy fix. It is not expected to move CTR in search.

Cause: the blogger agent's rule told posts to link "live deal pages or `/offers`". The rule in `.claude/agents/blogger.md` now says `/`, with `/offers` only for money offers. That edit is local and uncommitted, because the file already held other uncommitted changes.

## Verification

- Bare URLs after the nginx purge: 446 posts return 200 with the new text, 0 with the old text.
- The other 8 are merged posts that redirect (308), as intended.
- `/`, `/offers`, `/blog` and `/api/deals` return 200.

## Ship

- IndexNow 200 and Bing 200 for the 446 posts.
- Content edit in the database only. No code change, no deploy.
- Rollback copy of all 454 post bodies is in the session scratchpad (`bak-posts28off.json`), which is temporary.

## Closed

- 27f's open item, blog links to `/offers` with deal wording.

## Open

- `CLAUDE.md` still carries the old rule ("a live deal page or `/offers`"). Left for the owner.
- Re-measure `/stores/flipkart`, pressure-cooker and thermal titles once GSC covers the days after each change.
