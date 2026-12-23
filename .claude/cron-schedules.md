# RichDeals · SEO/AEO/GEO Cron Roster

Adapted from the portable playbook (`.claude/portable-seo-aeo-geo-playbook.md`)
for richdeals.in. Session-only crons (die when the Claude session exits;
auto-expire after 7 days). To recreate: paste "recreate all crons from
.claude/cron-schedules.md".

## Config
- SITE_URL: https://richdeals.in
- BRAND: RichDeals · GEO: India
- INDEXNOW_KEY: 33f3a9d63ca15676bbd90586ea80e65f (file: /33f3…​.txt)
- Blog is DB-driven + ISR → a new post shows on /blog within ~5min, NO redeploy.
- Insert a post: `cd apps/api && node scripts/insert-post.mjs <post.json>` (needs DATABASE_URL from apps/api/.env)

## Deal-ingestion crons (already running)
- telegram-deal-monitor — hourly @ :37 (`37 * * * *`)
- deal-ingest indiafreestuff — every 2h @ :23 (`23 */2 * * *`)
- desidime-ingest — every 2h @ :13 (`13 */2 * * *`) — session cron since 2026-09-29: stage-1 script only writes candidates, Amazon verify needs the logged-in browser, so Task Scheduler cannot run it unattended

## SEO fleet crons
1. CONTENT-SEO · every 6h @ :09 (`9 */6 * * *`) — ship 1 original SEO blog post (rotate BOFU/TOFU), insert to DB, IndexNow ping.
2. INDEXNOW · every 6h @ :53 (`53 */6 * * *`) — resubmit newest URLs + sitemap to IndexNow + Bing.
3. SCHEMA-AUDIT · daily @ 04:09 (`9 4 * * *`) — validate JSON-LD on top URLs (claude-seo:seo-schema), report only.
4. SITEMON · hourly @ :47 (`47 * * * *`) — uptime + deal-count sanity on richdeals.in.
5. AI-OVERVIEW · weekly Wed @ 11:09 (`9 11 * * 3`) — probe money queries for AI citations (claude-seo:seo-geo).
6. SEO-AUDIT-FIX · daily @ 05:28 (`28 5 * * *`) — full-site qiaomu-seo audit across all page types + apply safe on-page fixes (full permission / CEO mode) + deploy + freshness ping. Ask before money/creds/prod-delete/paid-data/outside-posting.

7. GSC-REQUEST-INDEX · daily @ 11:07 (`7 11 * * *`; moved 12-23 from 10:17 because the rolling 24h quota had not cleared). Request indexing for 10 never-requested guides through the GSC UI (Playwright richDeals profile, logged into GSC; flow in memory `gsc-request-indexing-ui`). Pick in-season and newest guides first, then evergreen "vs" and "which to buy" posts. Skip any slug in `data/gsc-requested.json`, append each result there with the date, stop on a quota error, and write `reports/gsc-reqindex-<date>.md`.

North star: clicks from Search Console (wire GSC when possible). Once ~30 blog
pages live + on-page saturated → shift energy to off-site REACH (reviews,
roundups) per playbook §5 — that's where AI-citation growth comes from.
