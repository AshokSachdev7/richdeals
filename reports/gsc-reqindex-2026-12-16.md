# GSC-REQUEST-INDEX 2026-12-16 (~10:50 IST)

**0/10 requested.** The quota window had not reopened.

| Post | Prior status | Result |
|---|---|---|
| #684 luggage-weighing-scale-worth-it-holiday-flights-india | unknown | "Oops, something went wrong" (the known first-request-of-session flake) |
| #683 whey-concentrate-vs-isolate-vs-plant-protein-which-to-buy-india | unknown | **QUOTA**, so the run stopped |
| #682, #644, #641, #639, #634, #633, #632, #631 | – | not attempted |

**Why:** the GSC request quota is a rolling ~24h window, not a calendar day (memory gsc-request-indexing-ui). Yesterday's 10 requests ran at about 15:30 IST because of the stall recovery, so at 10:47 today the window is still full. It reopens around 15:30 IST.

- These slugs were NOT appended to `data/gsc-requested.json`, because nothing was requested. They stay eligible.
- Next action: they can be retried after 15:30 today, or tomorrow's 10:47 run gets them (by then the window has fully rolled).

All 3 of today's and yesterday's new posts (#682–#684) are "unknown to Google", which matches the pattern in memory gsc-blog-unknown-to-google.
