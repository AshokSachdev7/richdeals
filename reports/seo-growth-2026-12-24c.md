# SEO-GROWTH 2026-12-24c (21:49 IST) — slot D, GEO/AEO + backlink prospects

## GEO/AEO pass (.claude/geo-rewrite-playbook.md, white-hat)
Candidates were the posts with GSC impressions in 28d. Each was checked for an answer-first lead and question-style H2s.

| Post | Before | After |
|---|---|---|
| best-running-shoes-under-1500-india (pos 34-37) | no answer-first lead, 0/8 question H2s | **Short answer** lead built only from the post's own Bottom line + FAQ (EVA foam, casual 5K, replace often, time a sale); 5 H2s reworded as buyer questions ("What does ₹1,500 actually buy you in a running shoe?", "How do you get the fit right when buying online?", …) |
| student-discounts-online-shopping-india (pos 20) | no answer-first lead, 0/7 question H2s | **Short answer** lead (student-ID schemes vs ordinary sales; the 4-8% education discount, which is in the post's FAQ; compact furniture); 4 H2s reworded as questions |
| boat-vs-noise-earbuds-india-2026, how-to-set-curd-in-winter, how-to-get-free-samples-freebies-india | already answer-first with question H2s/FAQ | no change (nothing to fix) |

A guard checked that every ₹ figure in the new leads already appears in the body; 0 new facts were introduced. FAQ (`###`) blocks are untouched, so FAQPage schema is unchanged.
Shipped: DB update, nginx cache purged, bare URLs verified carrying the lead, IndexNow HTTP 200 (5 urls). No code change, no deploy.

## Backlink prospects (owner-gated: I did NOT sign up or post anywhere)
GSC Links still shows **1 external link** (medium.com). This is the ceiling (penalty check 12-24). Ranked by effort vs value:

1. **Bing Webmaster Tools → "Import from Google Search Console"**: one click with the owner's Google login. It is not a backlink, but it opens Bing/Copilot/DuckDuckGo indexing. Highest value per minute.
2. **Free profile links** (owner email + captcha): Crunchbase org profile, F6S, about.me, Gravatar → richdeals.in.
3. **Indian blog directories**: IndiBlogger and BlogAdda list Indian blogs with a profile link; submit `/guides` as the blog URL.
4. **Journalist-query platforms** (Qwoted, Featured.com): answer Indian shopping/home-appliance queries; quotes earn editorial links. Our position-1 topics make credible answers: hard-anodised vs steel cookers, cooler pads, thermal sizing.
5. **Guest-post pitches** to Indian home/kitchen and gadget blogs: one original "X vs Y, which to buy" piece each, linking the matching richdeals guide. Outreach email sends as the owner → owner approves the list first.
6. **Pinterest business account**: every guide already has a 1200x630 branded cover; pinning guides to boards (Kitchen, Home, Gadgets India) gives nofollow traffic plus discovery.

Full campaign doc: `.claude/backlink-campaign.md`. Its "verify GSC" item is already done (the service account reads the property).
