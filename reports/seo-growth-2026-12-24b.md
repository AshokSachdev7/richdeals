# SEO-GROWTH 2026-12-24b (18:49 IST) — slot C, internal links

Audit (`internal-links-audit.cjs`): 553 live posts, 3,875 body links, **0 broken/redirected**.
Rendered template links (Keep reading + Prev/Next) already leave 0 live orphans since commit bbcc49c8. This slot works on BODY links:
link equity from the posts Google already shows, into related posts that no other post body links to.

Sources = posts with GSC impressions in the last 28d. Targets = body-orphan posts, hand-picked for real topical fit.
Token-overlap matches that do not fit were dropped (thermal size guide → cycle size, dustbin; running shoes → speakers).

| From (GSC impressions) | Added link to | Placement |
|---|---|---|
| aluminium-vs-hard-anodised-vs-steel-pressure-cooker-india (pos 1.0) | inner-lid-vs-outer-lid-pressure-cooker-which-to-buy-india-2026 | inline, inside its own "Inner lid vs outer lid" section |
| same | electric-rice-cooker-vs-pressure-cooker-which-to-buy-india-2026 | Related guides line before the closing section |
| best-running-shoes-under-1500-india | best-mens-shoes-under-500-india-2026 | Related guides |
| student-discounts-online-shopping-india | how-to-save-on-grocery-online-india, upi-credit-card-rewards-shopping-india | Related guides |
| how-to-get-free-samples-freebies-india (head of the free-samples cluster) | freebies-in-india-2026, free-sanitary-pad-period-care-samples-india-2026, free-shampoo-haircare-samples-india-2026 | Related guides (the head now funnels to its satellites) |

**8 links added, body-orphans 237 → 229.** The edit is idempotent; a re-run adds 0. Still 0 broken.
Shipped: DB update, nginx cache purged for the 4 posts (bare URL verified carrying the new link), IndexNow HTTP 200 (7 urls). No code change, no deploy.

Skipped: blue-light, curd-in-winter, boAt-vs-Noise, thermal (no genuinely related orphan). The YMYL "students earn money" match is noindexed, so it was excluded.
