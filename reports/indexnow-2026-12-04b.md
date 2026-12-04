# INDEXNOW tick — 2026-12-04b (~07:17 IST)

**Result:** The window was 6h (since 2026-12-04T01:16 IST). It covered 13 new deals, 9 repriced deals and 1 post, plus 3 hubs. IndexNow returned **HTTP 200 for 26 URLs**.

## Slugs pinged

**New deals (IFS 12-04b, #18351–#18363, all LIVE)**

- #18351 `/lux-champion-mens-semi-long-cotton-underwear-pack-of-5-b0f6ng7qd7`
- #18352 `/ant-esports-mountain-red-extended-gaming-mouse-pad-900x400mm-b0ffh1ld2l`
- #18353 `/pearlpet-hydrate-plus-leak-proof-water-bottle-b0fpxbg8c6`
- #18354 `/antec-a400i-tower-cpu-air-cooler-120mm-rgb-b0b1h8fbqd`
- #18355 `/boat-wave-call-3-plus-smartwatch-active-black-b0hk14qp5r`
- #18356 `/evm-n700-500gb-nvme-pcie-gen4-internal-ssd-b0grgspf7c`
- #18357 `/evm-h610-ddr4-lga1700-motherboard-b0gqstxyw1`
- #18358 `/evm-256gb-m-2-sata-iii-ssd-2242-b0d47fx4q5`
- #18359 `/maxsun-geforce-gt-710-2gb-ddr3-graphics-card-b08r8nzb3y`
- #18360 `/men-s-white-green-checked-full-sleeve-shirt-with-chest-pocket-b0hknvws5v`
- #18361 `/atomberg-renesa-epoque-1200mm-bldc-ceiling-fan-with-remote-b0gs4swqsr`
- #18362 `/kobo-fit-kid-machine-stitched-football-size-3-white-b07hb7171b`
- #18363 `/kinsco-aqua-punch-15l-copper-ro-uv-uf-water-purifier-b09glw2f7l`

**Repriced (PriceHistory rows in the window)**

- #3498 `/boat-aavante-2-1-1200-120w-soundbar-wired-subwoofer-b0f5bdtr4k`
- #4264 `/baidyanath-chyawanprash-avleha-1kg-aydh75dxcmk5znrf`
- #8556 `/quace-12-meter-decorative-42-warm-white-led-string-light-plug-for-indoor--outdoor-decorationsstring-lights-for-diy-party-home-decor-christmas-diwali-rs-79-amazon`
- #13593 `/dettol-lime-fresh-bathing-soap-150g-pack-of-5-b0dglhvlvq`
- #16426 `/hrx-icon-3-piece-hard-shell-suitcase-set-b0hlq3mkdr`
- #17131 `/boat-stone-510-25w-portable-bluetooth-speaker-midnight-black-b0hggh42r2`
- #17712 `/madhabi-cartoon-led-desk-lamp-b0fhkx62fv`
- #17924 `/treo-milton-lumino-fresh-glass-lunch-box-set-of-3-320ml-b0f4rgqwp4`
- #18117 `/sanfe-quick-fix-hair-eyebrow-touch-up-kit-b0fh9tr74c`

**Posts**

- #657 `/blog/bike-engine-oil-grade-15w-50-vs-10w-30-which-to-use-india` (its blog tick already pinged it; re-pinging is harmless)

**Hubs (added by slug mode):** `/`, `/offers`, `/sitemap.xml`

## CEO audit (~07:17 IST)

| Check | Value | Status |
|---|---|---|
| Prod `/` `/offers` `/blog` `/sitemap.xml` `/feed.xml` `/api/deals` | 6/6 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,741 / 0 / 472 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18363, ~128 min old | OK (overnight lull; desidime 08:26, IFS 08:53 next) |
| Posts | 525, 0 coverless, 0 seo-less | OK |
| Posts/day IST | 11-30..12-04 = 2 each (#648–#657) | OK |
| Crons | 9/9 (CronList matches roster) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- **Reprice the top-100 pins and write PriceHistory rows: 4 pins pass 7 days on 12-05, 82 on 12-06.**
- The IFS redirector is dead. The thumb-id fallback only works for Amazon.
- Only about 6 of the 13 Telegram groups are active.
- `affiliate()` nulls DesiDime Flipkart `/a/p/b?pid=` URLs.
- #2012 has a broken Flipkart URL (it is un-pinned and noindex).
- Prod has no REVALIDATE_SECRET. Adding one touches credentials, so it is the owner's call.
