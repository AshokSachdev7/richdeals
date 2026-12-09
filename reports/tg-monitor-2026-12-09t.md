# TG monitor 2026-12-09t (~20:05 IST)

**Result: 2 new deals pushed LIVE (bulk 201, count 2). IndexNow returned HTTP 200 for 5 urls.**

| Group / time | Deal | Price / M.R.P. | Verified |
|---|---|---|---|
| ONLINE SHOPPING DEALS 19:42 | MATCHITT reversible woven muffler (Ajio 442260321_charcoal) | ₹150 / ₹499 (70%) | Ajio tab read, in stock |
| Retry from tg 12-09s | LI'L TOMATOES girls tie-and-dye nightwear set (Ajio 466619281_pink) | ₹193 / ₹2,149 (91%) | Ajio tab read, in stock |

Both are linked through Cuelinks.

**New method:** Ajio returns 403 to curl and has no Product ld+json, but a browser-tab read of `.prod-sp` / `.prod-cp` works. Memory: `ajio-needs-browser`.

## Skipped or rejected

- **CoolzTricks 19:48, steel net roaster (B0CSG47BZY) at ₹167:** PDP ₹167, but only 15% off, 5 ratings and no hiRes image. Not deal-worthy.
- **Ajio retries from 12-09s:**
  - ONSOLE flip-flops: out of stock (M.R.P. only).
  - LI'L TOMATOES crop top: no price shown.
  - Pepe Jeans boys shirt: ₹989 vs channel ₹450, a drift.
- **SB 19:54, Dealzone 19:31, Dealdost 19:04:** Myntra loot or category hubs.

Both links are added to `tg-multi-seen.json` (6,659 entries).

**Script:** `apps/api/_tg1209t-push.mjs`

## CEO audit

- Green as of sitemon 12-09t (19:55): prod 6/6 200, 0 null price/image, 3 posts/day.
- The new pages return 200/200.
