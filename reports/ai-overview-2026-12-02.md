# AI-OVERVIEW weekly tick: 2026-12-02 (catch-up run, about 11:51 IST)

The recurring slot was skipped; the last report was 11-18. This run covers two weeks.

**Result:** AI Overview now appears on **8/8** money queries (it was 7/8). "best deals india" gained an AIO it did not have on 11-18. richdeals.in has **0 AIO citations and 0 organic results** on all 8, unchanged since 11-18. **1 GEO fix shipped:** an always-visible price-history summary on every deal page, built from real PriceHistory rows (commit 3ff3bb9, deployed and verified live). IndexNow returned **HTTP 200 for 105 URLs**.

## Method

- Playwright MCP (richDeals profile), `https://www.google.co.in/search?q=<query>&gl=in&hl=en`, one tab, sequential.
- For each query: is an AI Overview present, which domains does it cite, and does richdeals.in appear in the AIO or anywhere in the organic top 10.
- Diff against `reports/ai-overview-2026-11-18.md`.

## Per-query results

| # | Query | AIO | Cited in AIO | Change vs 11-18 | richdeals |
|---|---|---|---|---|---|
| 1 | amazon coupons | Yes | amazon.in, grabon.in, woohoo.in | woohoo.in new | none |
| 2 | flipkart offers | Yes | flipkart.com, pricehistory.app, facebook.com | pricehistory.app new (replaced cashify) | none |
| 3 | free samples india | Yes | samplr, tryandreview, indiafreestuff, smytten, youtube, instagram, earticleblog, nocostshop | nocostshop new, desidime dropped | none |
| 4 | how to get free samples in india | Yes | samplr, smytten, instagram, facebook, youtube, tryandreview, mysamplehub.in, desidime, earticleblog | mysamplehub.in new, indiafreestuff dropped | none |
| 5 | hot deals india | Yes | amazon.in, flipkart, desidime, dealsmagnet, dealofthedayindia.com, indiafreestuff, x.com | dealofthedayindia.com new, freekaamaal dropped | none |
| 6 | best deals india | **Yes (new)** | dealsmagnet, dealbuster.in, indiafreestuff, flipkart, jiomart, ajio, ondc.bajajfinservmarkets.in, amazon.in | had no AIO on 11-18 | none |
| 7 | flipkart deals | Yes | flipkart, offertag.in, indiafreestuff, grabon, pricehistory.app, facebook | offertag.in and indiafreestuff new, dealsmagnet dropped | none |
| 8 | best running shoes under 1500 | Yes | amazon.in, tatacliq, campusshoes, mirusports, someinfo.in, reddit | unchanged in shape | none |

## Most-cited domains (excluding marketplaces and social)

| Domain | AIO citations (of 8 queries) | Note |
|---|---|---|
| indiafreestuff.in | 5 | Our source site. Rose to the top deal aggregator in AIO citations |
| pricehistory.app | 2 | Cited for price-history answers on the Flipkart queries |
| dealsmagnet.com | 2 | |
| desidime.com | 2 | |
| grabon.in | 2 | Coupon queries |
| samplr / smytten / tryandreview | 2 each | The freebies cluster is held by sample-specific sites |

## Delta since 11-18

- AIO coverage rose from 7/8 to 8/8. Every money query now has an answer box above the organic results, so a page that is not cited gets fewer clicks even at an organic rank.
- richdeals citations stayed at 0 and organic presence stayed at 0. Nothing changed.
- Aggregators gained (indiafreestuff +2 queries, dealofthedayindia, dealbuster, offertag all new). Price-history tools also entered the Flipkart answers (pricehistory.app).
- Churn is high: 9 new cited domains and 4 dropped in two weeks. AIO citation slots are not locked in, so they are winnable.

## Fixed this tick

**Always-visible price-history summary on deal pages** (commit `3ff3bb9`, `apps/web/src/app/[dealSlug]/page.tsx`). This was recommendation #3 in the 11-18 report.

- Before: the price-history section rendered only when a deal had more than 1 PriceHistory row, so most deal pages had no price-history text an answer engine could quote.
- After: the section renders whenever there is at least 1 row. It is a labelled section (`aria-labelledby="price-history"`) with one summary sentence that can be quoted on its own:
  - 1 row: "We first tracked this deal at ₹X on DATE. That is the only price check so far; a new row is added each time the price is re-verified on the {store} page."
  - 2 or more rows: "We have checked this price N times since DATE. Lowest tracked: ₹X (date). Highest tracked: ₹Y (date). Latest check: ₹Z on DATE[, which matches the lowest price we have tracked]."
  - The existing dated `<ol>` still shows only when there are 2 or more rows.
- White-hat, per the GEO playbook: every number comes from real PriceHistory rows. No schema change and no fabricated claims.
- Why it helps: pricehistory.app is now cited on 2 of the 8 queries for exactly this kind of answer ("is this the lowest price?"). Our deal pages hold that data; until now they did not show it on most pages.
- Verified live after the deploy ("api 200 / web 308"):
  - `/lifelong-4-burner-glass-top-gas-stove-isi-b077xb2zzm`: "checked 2 times since 2 Oct 2026. Lowest ₹3,037 (2 Oct), Highest ₹3,399 (2 Dec), Latest ₹3,399 on 2 Dec 2026".
  - `/boat-nirvana-ion-anc-earbuds-crest-ai-smart-pearl-b0hfs6l9dc`: "first tracked at ₹2,699 on 2 Dec 2026 ... Amazon page".
- `/freebies` was also checked. It already opens with an answer-first intro, so it needed no change this tick.

**Freshness:** `indexnow-ping.mjs --paths` with the 100 top-100 deal paths from `/sitemaps/deals/sitemap.xml`, plus `/`, `/offers`, `/deals`, `/sitemap.xml` and `/sitemaps/deals/sitemap.xml`: **HTTP 200 for 105 urls**. In `--paths` mode the script adds no URLs of its own, so the hubs were listed by hand.

## Recommended next fixes (in order)

1. **"best deals india" hub answer.** This query is new to AIO, and it cites aggregator home and hub pages (dealsmagnet, dealbuster, indiafreestuff). Give `/offers` (or `/deals`) a 40-60 word answer-first block: what counts as a best deal on RichDeals, how prices are verified, and how many live deals there are. Use real counts only.
2. **Flipkart deals coverage.** offertag.in and indiafreestuff entered "flipkart deals". Check that the Flipkart store hub has an answer-first intro and links to the live Flipkart deal pages that now carry price-history summaries.
3. **Price-history entity signal.** Once more pins carry 2 or more PriceHistory rows (see the 12-06 reprice item below), the summary sentences turn into "checked N times / lowest" claims. That is exactly the shape pricehistory.app gets cited for.
4. **The ceiling is still authority, not on-page work** (see the `traffic-ceiling` memory). 0 organic presence on all 8 queries means the AIO cannot pick us, however good the copy. The backlink campaign (`.claude/backlink-campaign.md`) is the lever. Anything that posts as the owner on an outside platform needs the owner's go-ahead.

## Prod endpoints (06:21 UTC)

| Endpoint | Status | Time |
|---|---|---|
| `/` | 200 | 0.43s |
| `/offers` | 200 | 0.08s |
| `/blog` | 200 | 0.73s |
| `/sitemap.xml` | 200 | 0.09s |
| `/feed.xml` | 200 | 0.08s |
| `/api/deals` | 200 | 0.12s |

## CEO audit (about 11:51 IST)

| Check | Value | Status |
|---|---|---|
| LIVE / PENDING_REVIEW / EXPIRED | 17,650 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18273 / 18273 | OK, caught up |
| Posts | 521, 0 coverless. 12-01 IST = 2. 12-02 IST = 2 | OK |
| Session crons (CronList vs roster) | 9/9 present: tg-monitor, IFS ingest, desidime, CONTENT-SEO, INDEXNOW, SITEMON, AI-OVERVIEW, SCHEMA-AUDIT, SEO-AUDIT-FIX | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **82 top-100 pins reach 7 days of `priceValidUntil` on 12-06.** Reprice them with PriceHistory rows before then. This also feeds the price-history summary shipped today.
- IFS redirector flapping (8/56 resolved at 12-02f, then homepage). The thumb-id fallback finds Amazon only.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- DesiDime Flipkart `/a/p/b?pid=` URLs are nulled by `affiliate()`. The pid could be rebuilt into a `/p/itm` URL.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- Tooling: the `reticle` MCP server failed to connect this session. It is not used by any cron.
