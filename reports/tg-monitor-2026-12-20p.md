# TG monitor 2026-12-20p (~15:58 IST)

**Result: 1 new deal pushed LIVE (bulk 201, count 1) and 2 live rows repriced (PriceHistory written). IndexNow HTTP 200 for 6 urls.**

## Pushed (PDP-verified, host www.amazon.in, ATC present)

| Item | Price / M.R.P. | Rating | Source |
|---|---|---|---|
| Halonix 12 W B22 LED, pack of 10, 6500K (B0CZLLLPK1) | ₹719 / ₹1,000 | 4.4 (139) | CoolzTricks |

## Repriced (reposts caught by the push dedup gate)

- **#10312 Halonix 10 W B22 LED, pack of 10 (B083KJ4MQ7):** ₹399 → **₹429** (M.R.P. ₹1,990). CoolzTricks "@429". The legacy slug contains "rs-599"; it is kept as-is (changing it would 404 the URL). The ₹ guard confirmed the copy now carries only ₹429 / ₹1,990.
- **#6192 Philips 9 W motion-sensor B22 LED (B09T37S9Y5):** ₹189 → **₹132** (M.R.P. ₹699). Dealzone "132".

## Skipped

- **SB Loots:** Olay beauty products up to 62% off (Myntra hub).

All 4 links added to `data/tg-multi-seen.json`.

## CEO audit

| Check | Value |
|---|---|
| Prod | Green per sitemon 12-20p |
| PENDING | 0 |
| Posts 12-20 IST | 2 |

Scripts: `apps/api/_tg1220p-push.mjs`, `_tg1220p-reprice.cjs`.
