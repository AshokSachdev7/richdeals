# TG monitor 2026-12-10m (~13:00 IST)

**Result: 0 pushed. 1 candidate was deferred because session context hit the critical threshold (75%).**

| Group / time | Post | Outcome |
|---|---|---|
| Dealzone 11:57 "483" (myntr.it/Mw6ZKDw) | Myntra single product at ₹483 | **DEFERRED.** It resolves to `trackingv3.linkredirect.in/visitretailer/2468?...&dl=<url-encoded myntra url>`. My id regex did not decode `dl=` before matching. **Fix:** `decodeURIComponent(new URL(final).searchParams.get('dl'))`, then match `/(\d{6,9})/` (same as the shoppingenie/SB pattern in 12-09s). The link is deliberately NOT added to `tg-multi-seen.json`, so the next session re-checks it |
| SB 12:44, CoolzTricks 12:33 | STREET9 women "upto 90%", Myntra luggage "starts @1188" | Category hubs |
| ONLINE SHOPPING DEALS 11:30, Dealdost 11:12 | Jockey vests, Blinkit hooks | Handled in tg 12-10l |

`tg-multi-seen.json` now has 6,697 entries.

## CEO audit

- 18,063 LIVE.
- 0 null price/image.
- 12-10 at 2 posts; 0 unpushed.
- **The session must be /cleared soon.** Context exhaustion on 12-09 caused about 24h of deferred ingest ticks.
