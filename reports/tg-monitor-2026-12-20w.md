# TG monitor 2026-12-20w (~22:58 IST)

**Result: 1 new deal pushed LIVE (bulk 201, count 1). IndexNow HTTP 200.**

| Item | Price / M.R.P. | Verified |
|---|---|---|
| MANGO women's striped pure-cotton T-shirt, white (Myntra 35184395) | ₹267 / ₹890 | wishlink → Myntra; curl `discountedPrice` 267, `mrp` 890; InRDeals |

**Fix:** the title was first pushed as "Men". Myntra `gender` is "Women", so the title and description were corrected in the DB right after the push (the slug keeps "men"; changing it would 404).

## Skipped

- **SB Loots:** Crompton Twist T-lamp 10 W ×4 (no buy box on the PDP).
- **Dealzone:** Reebok women's clothing (Myntra hub).
- **CoolzTricks:** Zandu Shilajit BOGO (health supplement, multi-qty).

All 4 links added to `data/tg-multi-seen.json`.

Script: `apps/api/_tg1220w-push.mjs`.
