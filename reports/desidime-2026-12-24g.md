# DesiDime ingest 2026-12-24g (~13:30 IST)

**Result: 0 pushed.** Stage 1: 16 cards, 6 resolved, 1 in DB, 5 fresh (all Flipkart). Read in the Playwright tab:

| pid | Item | DD card | PDP | Verdict |
|---|---|---|---|---|
| TABHTSZKF5CYZBYH | OnePlus Pad Go 2r Lite | ₹26,249 | ₹28,499 | drift (bank-card price), reject |
| TVSHM44HM6VHUUFQ | TCL T6D 65" QLED | ₹41,390 | ₹42,953 | drift (CC offer), reject |
| MOBHHM6TDJP7TNNS | realme 16 5G 128GB | ₹28,689 | ₹34,499 | drift, reject |
| APFGVG6EVDNTDGMX | Eureka Forbes AP 355 | ₹6,834 | ₹6,999 | drift, reject |
| SFFHR5MSEVZ4QUGB | Doctor Ortho Comfy slippers | ₹244 | ld ₹244, visible ₹219-₹448 variants | unclear price/M.R.P., reject |

All 5 written to data/dd-rejected.json (Date.now()). Note: Flipkart ld+json in the tab carried the M.R.P. for 3 of 5, so visible price is the check.

CEO audit: prod 200, LIVE 18,626, PENDING 0, null price/image 0, posts 12-24 = 2, broadcast cursor 19269 vs DB max 19279 (external cron, self-heals).
