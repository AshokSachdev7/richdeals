# GSC Request indexing 2026-12-20 (~10:50 IST)

**Result: 10/10 "Indexing requested". No quota hit.** `data/gsc-requested.json` now has 61 entries.

Run in a new Playwright tab on `sc-domain:richdeals.in`. Tab 2 was on a different property (aquarius-advt.me) and was left untouched.

| # | URL (/blog/…) | Prior status | Result |
|---|---|---|---|
| 1 | winter-gifts-for-parents-india-christmas-new-year-2026 (#688) | unknown | ok |
| 2 | walking-pad-vs-treadmill-small-flat-india-2026 (#690) | discovered | ok |
| 3 | mechanical-vs-membrane-keyboard-which-to-buy-india-2026 (#692) | discovered | ok |
| 4 | memory-foam-vs-microfibre-vs-cotton-pillow-which-to-buy-india (#691) | discovered | ok |
| 5 | electric-rice-cooker-vs-pressure-cooker-which-to-buy-india-2026 (#689) | discovered | ok |
| 6 | mink-vs-sherpa-vs-fleece-vs-microfibre-blanket-which-is-warmest-india (#616) | discovered | ok |
| 7 | do-thermal-blackout-curtains-keep-room-warm-winter-india (#618) | discovered | ok |
| 8 | does-room-heater-reduce-oxygen-dry-air-safety-tips-india (#612) | discovered | ok |
| 9 | chapped-lips-winter-lip-balm-ingredients-that-work-india (#617) | discovered | ok |
| 10 | keep-lunch-warm-till-afternoon-insulated-tiffin-vs-lunch-bag-india (#615) | discovered | ok |

## Selection

- **Newest first:** all 5 posts from 12-19 and 12-20 (#688-#692). These were the only unrequested posts among the latest 40.
- **Then in-season winter posts** from the older backlog (blanket, thermal curtains, room-heater safety, lip balm, warm lunch). None were in `apps/web/post-redirects.json`.
- Every prior status was "discovered" or "unknown". None was indexed yet, which fits the 12-07 finding that most posts are never crawled.

## Next

The next run picks the next unrequested winter and "vs" posts: phone tripod vs gimbal, garment steamer vs iron, stand mixer vs hand mixer, and so on.
