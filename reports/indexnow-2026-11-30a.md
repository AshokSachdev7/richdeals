# INDEXNOW tick: 2026-11-30a (about 01:16 IST)

**Result:** **HTTP 200, 42 URLs**: 39 slugs plus 3 hubs (`/`, `/offers`, `/sitemap.xml`). Run in slug mode with `node apps/api/scripts/indexnow-ping.mjs <slugs>`. `--paths` was not used.

## Window

The window is the 6h ending at the tick: 2026-11-29T13:46Z to 19:46Z (19:16–01:16 IST). It starts exactly where indexnow 11-29d ended.

| Bucket | Count | How it was selected |
|---|---|---|
| New LIVE deals | 24 | `createdAt` in the window and status LIVE: #17920–17943 (tg-monitor, desidime 11-30a, ingest 11-30a) |
| Repriced LIVE deals | 14 | A `PriceHistory.postedAt` row in the window, the deal is LIVE, and it is not new: #649, 1530, 2952, 4351, 8822, 8897, 9184, 9386, 11377, 12862, 13496, 14657, 15850, 17687. `Deal.updatedAt` was not used, because it is the click counter |
| Posts | 1 | #648, passed as `blog/<slug>` so that slug mode maps it to `/blog/...` instead of a root path that would 404 |

Every new deal and the post were already pinged in their own batch. This tick is the catch-all re-ping.

## Slugs pinged (39)

```
kids-full-sleeve-sweatshirt-boys-girls-b0ht39wnnj
blaupunkt-sbw-chicago-20-2-1-soundbar-120w-b0dwx8j3js
philips-essential-air-fryer-hd9200-60-4-1l-b09k7rlcpl
zaveri-pearls-gold-plated-meenakari-jewellery-set-29376162
treo-milton-lumino-fresh-glass-lunch-box-set-of-3-320ml-b0f4rgqwp4
cello-wild-poppy-dazzle-opalware-dinner-set-33-pieces-b0h6qftffl
yonex-bg-80-badminton-string-b01a9ec1ui
fedus-cat6-ethernet-cable-3-metre-b08cskrt23
treo-by-milton-aurelia-palma-opalware-dinner-set-13-pieces-b0g7zp2mkv
mens-ankle-length-socks-cotton-blend-pack-of-5-b0gqhk7dfv
fastrack-analog-digital-black-dial-mens-watch-nm38035sp01-b079h8yjth
jbl-wave-buds-2-anc-true-wireless-earbuds-b0dhlblfxq
gadgets-wrap-printed-vinyl-skin-ps5-controller-b0b285s37t
nextron-nforce-rx-580-8gb-gddr5-graphics-card-369adcf3810a
bosch-302l-3-star-maxflex-convert-frost-free-triple-door-refrigerator-cmc33s33vi-b0h9t73hj7
skechers-mens-non-terry-bamboo-ankle-socks-pack-of-3-b0fd9r92q7
nintendo-switch-ac-adapter-official-b01n7ruz49
casio-g-shock-gr-b300-1a4dr-bluetooth-analog-digital-watch-b0dcnls913
bose-soundlink-micro-2nd-gen-portable-bluetooth-speaker-b0fdld34v5
tommy-hilfiger-mens-leather-coin-wallet-gistel-tan-b0gpfv4sjb
himalaya-total-care-baby-pants-diapers-xl-112-count-b0h6bvnklf
dove-hydration-boost-serum-body-wash-300ml-b0fkh56184
ustraa-khaki-deodorant-body-spray-for-men-150ml-pack-of-3-b0bnn1hc8d
striders-2-pcs-bts-set-in-gift-box-paw-patrol-rescue-pups-for-boys-b0fzkcbwsz
haier-325-l-3-star-frost-free-triple-inverter-double-door-bo-B0H34P
73-off-dove-body-wash-1l-256-B0BHTQ
axe-excite-3-in-1-body-face-hair-b0bhtpyrpw
lakme-blush-glow-strawberry-freshness-gel-face-wash
havells-glydo-1000-watt-dry-iron-with-american-heritage-non-stick-sole-plate-aerodynamic-design-easy-grip-temperature-knob--2-years-warranty-charcoal-blue-rs-699-amazon
ecolink-25-watt-led-strip-light-cool-day-light-60-leds
lattafa-khamrah-waha-eau-de-parfum-100ml
lattafa-khamrah-waha-eau-de-parfum-100ml-unisex-1859
flipkart-smartbuy-pureaura-9-l-ro-uv-uf-copper-alkaline-water-purifier-waphztvgpgu4g9jg
bosch-207-l-3-star-direct-cool-single-door-refrigerator-cst20s23vi-fine-steel-b0gmqpz92z
consistent-128gb-2-5-sata-ssd-b08w369flh
medimix-ayurvedic-skinfit-soap-125g-pack-of-5-b0b49l5jh2
wipro-elato-bs202-1000w-ceramic-grill-sandwich-maker-b0csfp59jg
olay-regenerist-retinol-24-night-cream-b08698tw6x
blog/body-wash-vs-soap-which-is-better-india
```

## Spot check on prod

The first 3 deal slugs and `/blog/body-wash-vs-soap-which-is-better-india` all return 200.

## CEO audit (about 01:16 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.16s, `/offers` 0.08s, `/blog` 0.49s, `/sitemap.xml` 0.05s, `/feed.xml` 0.08s, `/api/deals` 0.08s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,323 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17943 (17 min old) / 17943 | OK, caught up |
| Posts | coverless 0 / 1 on 11-30 (IST) | OK. The 06:39 tick covers the second post |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots (due 11-30). #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead | Carried |
