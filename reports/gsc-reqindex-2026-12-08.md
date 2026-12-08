# GSC-REQUEST-INDEX 2026-12-08 (~10:50 IST)

**Result: 1 of 10 requested. Quota hit on the 2nd.**

| URL | Prior status | Result |
|---|---|---|
| /blog/thermal-innerwear-size-guide-snug-vs-loose-fit-india | URL is unknown to Google | **Indexing requested** |
| /blog/geyser-mcb-rating-16a-vs-20a-vs-32a-which-amp-india | URL is unknown to Google | **QUOTA**, stopped |

**Not reached** (carried to the next run, not logged as requested):

- how-to-iron-woollen-sweater-shawl-jacket-steam-iron-india
- overcoat-buying-guide-india-fabric-fit-length-winter-2026
- geyser-not-heating-water-causes-fixes-india
- how-to-dry-clothes-indoors-winter-without-damp-smell-india
- oil-filled-radiator-vs-fan-heater-vs-convector-which-to-buy-india
- moisture-absorber-calcium-chloride-vs-silica-gel-vs-charcoal-india
- bike-engine-oil-grade-15w-50-vs-10w-30-which-to-use-india
- do-blue-light-glasses-work-blue-cut-vs-anti-glare-india

## Why only 1

The GSC "Request indexing" quota is a **rolling ~24-hour window**, not a calendar day:

- The first batch of 10 went in at about **17:20 IST on 12-07**.
- At 10:47 IST on 12-08, those requests were still inside the window, so only 1 slot was free.
- This is a one-off alignment issue. From tomorrow, the 10:17 run sits more than 24h after today's single request and the 12-07 batch.

**Expected tomorrow:** the full quota of about 10. The 8 carried guides lead the list.

Memory `gsc-request-indexing-ui` now records this. `data/gsc-requested.json` has 11 entries.

## CEO audit

- Prod 6/6 200 (desidime 12-08f, 10:45).
- Everything else is unchanged since sitemon 12-08k.
