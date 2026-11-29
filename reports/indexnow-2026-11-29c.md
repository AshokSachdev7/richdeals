# INDEXNOW tick: 2026-11-29c (about 13:16 IST)

**Result:** **HTTP 200, 49 URLs** (46 slugs plus 3 hubs: `/`, `/offers`, `/sitemap.xml`). Run in slug mode with `node apps/api/scripts/indexnow-ping.mjs <slugs>`. `--paths` was not used.

## Window

The window is the 6h ending at the tick: 2026-11-29T01:46Z to 07:46Z (07:16–13:16 IST).

| Bucket | Count | How it was selected |
|---|---|---|
| New LIVE deals | 36 | `createdAt` in window, status LIVE: #17860–17895 (desidime 11-29f/g, tg-monitor 11-29h–m) |
| Repriced LIVE deals | 10 | A `PriceHistory.postedAt` row in the window, deal LIVE, not new: #642, 1503, 1816, 2230, 4096, 9135, 9835, 14065, 17209, 17643. `Deal.updatedAt` was not used, because it is the click counter |
| Posts | 0 | No post was published or updated in the window. Today's 2 posts went out before 07:16 IST and were pinged at publish time and in indexnow 11-29b |

Every new deal was already pinged in its own ingest batch. This tick is the catch-all re-ping.

## Slugs pinged (46)

```
eclet-8-5-inch-digital-doodle-slate-lcd-writing-board-b0h1j3r8wv
go24-pexpo-bistro-stainless-steel-water-bottle-1l-pack-of-5-b0c9tpxl32
renee-fearless-eyeshadow-palette-12g-smokey-30089766
rousrie-madhubani-art-framed-painting-pichwai-b0f91d628s
diesel-caged-analog-black-dial-mens-watch-dz1949-b08kt44sp7
alan-jones-girls-cotton-blend-hooded-sweatshirt-b0bljx5fct
gesto-5v-rgb-neon-led-strip-light-5m-app-remote-b0f4l4m898
sugar-free-gold-low-calorie-sweetener-100-sachets-pack-of-2-b08bd7bzbg
growgether-water-baby-wipes-newborn-72-count-pack-of-5-b0f9nybvm6
bajaj-mx-17-1600w-steam-iron-non-stick-soleplate-b0h8ybtv14
toyshine-bot-robot-pioneer-toy-for-kids-orange-b082bcyztd
spacewood-lilly-queen-size-engineered-wood-bed-box-storage-b0dwxmxxpn
cello-san-oasis-rocks-glass-set-of-6-290ml-b0h4h46bpr
vinod-grandior-triply-stainless-steel-cookware-set-4-pcs-b0hbbz53ns
pearlpet-orbit-bpa-free-water-bottle-set-of-5-500ml-b0gv4bl29v
pigeon-zoom-electric-chopper-250ml-blue-b0b21p5h1r
cello-infuse-water-bottle-set-of-2-800ml-b07jc1gmjv
larah-by-borosil-diana-opalware-dinner-set-19-pieces-b07g43lzhh
attro-kitty-kart-3-compartment-lunch-box-800ml-b0fjmlgm2c
treo-by-milton-aurelia-lunis-opalware-dinner-set-of-18-b0g81b45dc
signoraware-bpa-free-square-dinner-set-21-pieces-yellow-b00jjh0m12
kwality-choco-flakes-1-2kg-b0dnm9nq26
prestige-hard-anodised-milk-pan-1-5l-16cm-glass-lid-b01684ohw8
schneider-240l-2-star-convertible-frost-free-refrigerator-srf-2522cms-b0hk7y7byq
puma-mens-cotton-classic-printed-boxer-shorts-b0cst57j4g
milton-pro-cook-20cm-triply-stainless-steel-frying-pan-lid-b08k49l1p7
attro-festive-super-cat-2-layer-kids-lunch-box-b0d4z3r2gy
attro-savour-dinosaur-3-compartment-kids-lunch-box-b0dh88tt8c
fossil-decker-brown-watch-b00ducik7u
skechers-go-run-consistent-running-shoes-b0fms2gt7n
cello-munch-mate-lunch-box-with-bag-black-b0h3p8w2lz
pigeon-imperi-cast-iron-concave-tawa-28cm-b0cylsbqcr
milton-flora-1000-insulated-casserole-750ml-b0dz21gnhv
drivenova-d320100n-320gb-sata-internal-hard-drive-ihdhspy8dvs8zkty
timex-analog-couple-watch-set-round-dial-b0cxtg2sts
amazon-basics-memory-foam-travel-neck-pillow-eye-mask-ear-plugs-b0h7x6pw4b
apply-5-coupon-pond-s-pure-detox-face-wash-200-g-daily-exfoliating-bri-b08pq6
ponds-bright-beauty-spot-less-face-wash-200g-b08nyd1ggk
fytika-sea-buckthorn-pulp-concentrate-juice-300ml-b0fbkcfsky
amazon-basics-axial-6-window-fan-22w-7-blades-135mm-sweep-lo
ponds-hydra-miracle-super-light-gel-b0dz35jc3d
bajaj-endure-gracio-25l-water-heater-43bv
signoraware-shake-n-shake-bpa-free-plastic-bottle-500ml-b0d485
carrot-projection-flashlight-toy-24-slides-b0gh19plng
solimo-non-stick-casserole-with-glass-lid-18cm-2l-set-of-2-b07p912r19
signoraware-bpa-free-round-dinner-set-31-pieces-b00jjh0djs
```

## CEO audit (about 13:18 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.22s, `/offers` 0.10s, `/blog` 0.58s, `/sitemap.xml` 0.08s, `/feed.xml` 0.09s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,276 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17895 / 17895 | OK, caught up |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 | OK, rule met. Next CONTENT-SEO run at 18:39 |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 5 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is flapping (0/3 at 11-29g) | Carried |
