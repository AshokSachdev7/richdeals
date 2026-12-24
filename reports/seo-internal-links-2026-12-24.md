# Internal links + sitemap/llms cleanup — 2026-12-24

## Sitemap + llms (owner: "sirf blogs, deals nikal de")
- `/sitemap.xml` index: blog child only (unchanged since 12-07).
- `/sitemaps/deals/sitemap.xml`: **deleted → 404**.
- `/llms.txt`: guides only (40 newest + hubs). The Stores / Categories / deal-data sections were removed: 0 deal/store/category links left.
- `/llms-full.txt`: all 546 live guides; the Top Deals block and the store/category lists were removed. Redirected and YMYL-noindexed posts are excluded.
- Deal pages keep their own index/noindex gate (top-100 index, rest noindex,follow).

## Internal links — the real problem
Body scan of 552 live posts (3,869 internal links):
- 2,045 links → deal pages (mostly noindex), 737 → other posts, 832 → static hubs.
- **238 posts had zero inbound links from other posts**; 230 posts linked to no other post.
- Root cause: `relatedPosts()` broke ties by newest date → every "Keep reading" block pointed at the newest posts.

Fix (deployed, verified by crawling all 570 prod post pages):
- Tie-break on a pair hash (spreads links over the archive), 6 related instead of 3.
- Previous / Next guide chain on every post (every live post gets >= 2 inbound links).
- **Live orphans 238 → 0**, median inbound 7, max 59. Remaining 24 = 18 redirected + 6 noindexed (correct).
- 1 broken body link fixed (root-level blog slug, missing `/blog/`).
- Scripts kept: `apps/api/scripts/internal-links-audit.cjs`, `internal-links-verify.mjs`.

## 24/7 agent
New session cron **SEO-GROWTH** every 3h @ :19 (roster item 8), rotating:
A striking-distance queries (GSC pos 5-30) → tighten title/H2/FAQ · B low-CTR title/desc rewrites ·
C internal-link audit + contextual links · D GEO/AEO playbook pass + backlink prospect list (no outside posting).
Session-only: dies when this Claude session exits; "restore all crons" recreates all 10.
