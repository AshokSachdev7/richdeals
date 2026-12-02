# TELEGRAM-DEAL-MONITOR tick: 2026-12-02f (about 05:44 IST)

**Result:** **0 new deals.** The sidebar is unchanged since 12-02e (about 04:40 IST): no source group has posted after the SB Loots 02:32 channel promo. IndexNow: n/a (0 slugs).

## Sidebar read

- One `browser_evaluate` call read the sidebar of the Playwright `richDeals` profile at 05:44 IST.
- Newest source posts: SB Loots 02:32 (promo, rejected in 12-02c), Dealzone 00:49, Rogerkart 00:32, CoolzTricks 00:30. All were handled in earlier ticks.
- The RichDeals row at 04:34 is our own channel (#18250 SOS gainer), not a source. Spam Leads (05:36) is a lead-form inbox, not a source.
- No candidates, so no shortlink resolve, PDP verify, dedup or push this tick. `tg-multi-seen.json` unchanged.

## Freshness

| Check | Result |
|---|---|
| IndexNow | n/a, 0 new or repriced slugs |
| Sitemap | ISR, at most 30 min stale; nothing new to carry |
| `llms.txt` | `force-dynamic`, built per request |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,627 / 0 (EXPIRED 473) | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18250 (about 74 min old); cursor 18250, caught up | OK |
| Posts | 520, 0 coverless, 0 SEO-less. 12-01 IST = 2. 12-02 IST = 1 at 05:44 IST; the next CONTENT-SEO tick (about 06:39 IST) brings it to 2 | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector was dead in 12-01k, 12-01l, 12-02a, 12-02b and 12-02c. The thumb-id fallback finds Amazon products only, so Flipkart cards are lost.
- 82 top-100 pins reach 7 days of price validity on 12-06: reprice them (with PriceHistory rows) before then.
- IFS Cloudflare returns 403 to Node fetch; curl with a Chrome UA still gets 200.
- DesiDime `/new` sometimes returns 0 cards on the first fetch and recovers on retry.
- Hamaramall and JioMart product pages serve no ld+json, so those cards are skipped.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
- Tooling: the `reticle` MCP server failed to connect this session. It is not used by any cron.
