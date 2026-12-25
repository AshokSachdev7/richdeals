# DesiDime ingest 2026-12-25f (~10:50 IST) — BLOCKED (C: disk full)

Stage 1 (curl, works): 35 cards, 11 resolved, 1 in DB, 3 rejected <24h, **7 fresh**, including TOSAA Kitchen-in-Box 4pc (₹1,447),
Tosaa triply honeycomb kadhai 26cm (₹967), Sansui AquaZen 5.9L instant geyser (Flipkart ₹2,799) and Panasonic CR2032 x5 (₹115).
DiaSano pasta and Pampers are grocery/consumables, so they would be skipped anyway.

**0 pushed.** PDP verification needs Playwright, and **C: has 0 bytes free**, so Chrome cannot load pages (see ifs 12-25f).
Flipkart curl ld+json is known-unreliable (M.R.P. shown as price), so nothing is pushed unverified.
The candidates were NOT written to dd-rejected, so they re-surface on the next DD tick once C: has space.

**Owner action required:** free space on C:.
