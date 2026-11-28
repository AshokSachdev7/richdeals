# INDEXNOW tick: 2026-11-28d (about 19:17 IST)

**Result:** IndexNow returned **HTTP 200** for 115 URLs. That is 112 slugs plus the 3 hub URLs (`/`, `/offers`, `/sitemap.xml`) the script adds automatically. Everything went in one slug-mode call. `--paths` was not used.

## Window (last 6 hours from 13:16 IST, from the DB)

| Bucket | Count | How it was selected |
|---|---|---|
| New LIVE deals | 90 (#17693–#17782) | `createdAt` within the window. Batches: ingest 11-28h and 11-28i, desidime 11-28j, and tg-monitor 11-28r and 11-28s |
| Repriced LIVE deals | 22 | A `PriceHistory.postedAt` row within the window on a deal created before it. `updatedAt` is not used because it is the click counter. |
| Posts | 0 | No post was created or updated in the window. #643 and #644 were pinged when they were published |

**Repriced ids:** 550, 642, 1306, 1370, 1471, 1498, 1974, 2503, 3605, 4174, 4312, 4541, 5192, 8126, 8477, 10582, 10653, 10956, 12642, 13350, 13500 (revived from EXPIRED), 15081. All are LIVE.

Every batch had already been pinged with HTTP 200 when it was pushed, so this tick is a catch-all re-ping. Sending a URL to IndexNow twice does no harm.

## Slugs pinged (112)

```
dylect-clean-prime-high-pressure-car-washer-pump-b0hbw6tsyd
aristo-storewell-104-air-tight-container-720ml-set-of-2-b09wqzxfmq
zebronics-90w-compact-soundbar-subwoofer-hdmi-arc-b0f7xnf1qf
pigeon-stovekraft-non-stick-biriyani-pot-lid-5l-b00f2f9co8
purina-friskies-seafood-sensations-adult-dry-cat-food-6kg-b07sfr68y3
frendo-4wd-remote-control-drift-stunt-car-b0fywtyxnw
longway-25l-5-star-automatic-storage-water-heater-b0h99zzcfb
kratos-type-c-to-lightning-20w-fast-charging-cable-b0f42y86qr
mivi-duopods-maxx-tws-earbuds-b0fdgsd2gm
longway-15l-5-star-automatic-storage-water-heater-b0h99pklml
mee-mee-small-taped-diapers-b0dp6d63zg
ratnas-2-in-1-puzzle-clock-b075rzpdvc
khadi-herbal-sandalwood-turmeric-body-wash-b0fj6fcmqh
neud-milan-da-vinci-perfume-gift-set-100ml-b0cd1w59xf
wolpin-8-piece-makeup-brush-set-pink-b0b7qlp14r
2000w-copper-immersion-water-heater-rod-b0hprm9ngn
goldenhub-red-starfish-plush-toy-b0d1gb1mq5
glun-whale-safety-drawer-lock-b0crpcxrqs
mothercare-baby-romper-sleepsuit-b0fqnpfp5r
madhabi-cartoon-led-desk-lamp-b0fhkx62fv
auno-foldable-laptop-study-table-b0hgmctvvf
first-kick-waterproof-baby-bed-protector-b09wf37wnf
myx-womens-silk-chanderi-kurta-b0ch865v3z
lifelong-10-inch-planters-with-tray-b0dvtb37rf
lifelong-kids-pvc-raincoat-b0gkn7pdkd
vivela-chakla-belan-stand-b0fn3rfyym
vector-x-mens-activewear-t-shirt-b0h2pv1ckn
zureni-self-adhesive-tissue-holder-b0gn1h1dnq
smart-picks-mini-alpha-numero-board-b083v3r14v
boxjoy-8-shelf-shoe-rack-4-doors-b0gx69dzr1
xech-10000mah-22-5w-power-bank-b0hdtqclwn
designskinz-decorative-fridge-magnet-b0grnp3vwc
kratos-aluminium-tripod-stand-130cm-b0gky1rb1g
symbol-boys-jacket-b09br9ncy2
vaayu-multi-purpose-laptop-table-b0hhfcswc8
impakto-chunky-womens-casual-sneakers-b0dmjx8bv9
symbol-mens-festive-long-kurta-b0f9fc8p55
nisoo-5g-wifi-projector-b0h9pvq6dp
asus-tuf-gaming-a15-ryzen-7-rtx-3050-b0hlssc9lg
house-of-quirk-lazy-susan-turntable-b0bqyg4rwp
bonkaso-750ml-kraft-takeaway-containers-20-b0f547qqyq
larah-by-borosil-nargis-21-piece-dinner-set-b0c7mjfvdm
aqua-d-pure-uv-uf-water-purifier-12l-b0cx97111v
dove-original-roll-on-deodorant-50ml-b0cmqjnb48
jk-vision-v380-pro-4g-sim-camera-b0fj5cqg6k
ant-esports-gp300-pro-v2-wireless-controller-b08d5xk13t
truke-aura-pro-tws-earbuds-b0fkbvh5wk
kratos-k14-selfie-stick-tripod-b0fccdyqhh
nike-fission-womens-liquid-body-fragrance-deodorant-75ml-b0dkc5pmdc
sanfe-gofresh-5-in-1-travel-toothbrush-pack-of-5-b0gp18j4bt
rubx-rubber-coated-hex-dumbbells-7-5kg-x-2-15kg-pair-b06xkqmr51
extra-large-waterproof-picnic-beach-blanket-sand-free-foldable-b07pm5brwz
adidas-men-fluidglow-m-running-shoe-b0928plnff
bajaj-almond-drops-moisturising-soap-125g-pack-of-3-b0ff3gym52
visio-world-40-inch-full-hd-smart-qled-android-tv-b0gxnnd5ds
wildplay-midnight-perfume-40ml-unisex-b0dtjbtkdx
mikram-womens-briefs-b0hnt2bwyg
nippo-thor-alkaline-aa-batteries-pack-of-10-b0c73q76tf
giordano-analog-mens-wrist-watch-b0ch16t3y6
portable-mini-electric-stitching-machine-b0hk48xf76
btag-disposable-kitchen-towel-roll-b0hcymw989
lifelong-cuppy-baby-swim-ring-b0h8dm75sm
ekam-3-wick-soy-wax-scented-candle-b0bckn1qtl
bouncefit-144-wireless-neckband-b0hll854y6
polycab-wizzy-plus-bldc-1200mm-ceiling-fan-b0h9xx194f
deep-insect-cricket-protein-powder-b0dk6xvl2d
attro-prime-carbon-lunch-box-b0h7b82d74
eclet-8-5-inch-lcd-writing-tablet-b0h12488pw
lr-decor-stainless-steel-mixing-bowls-set-of-5-b0dzxvrcr5
storio-ring-toss-game-b0hg1zf8sd
cable-world-dual-tip-markers-24-colours-b0g2h3fw4x
crae-digital-body-weight-scale-b0gl7hw4nc
ganesh-livo-insulated-lunch-box-b0f2j3dc17
adidas-mens-base-x-m-running-shoes-b0fn7w89wk
crae-wall-screw-hooks-b0gfm79snl
crae-hand-gripper-with-counter-b0gz6z17kp
btag-2l-pressure-spray-pump-b0gd7k8ngk
armaf-soul-eau-de-toilette-100ml-b0gzw8ql3h
beardo-godfather-gift-combo-b0hfyqhsb1
crae-foam-roller-b0gz6vttkk
attro-prime-fit-fusion-shaker-bottle-600ml-set-of-3-b0h79zmbrl
the-pets-company-reflective-dog-leash-collar-set-medium-b07cp395sh
ezra-treat-cylinder-dog-chew-toy-b0fgqyfp9f
the-pets-company-reflective-leash-collar-set-4ft-20mm-b0blzp9g1l
wipro-garnet-9w-led-emergency-bulb-b22-b0839hdhgf
loreal-paris-hyaluron-moisture-72h-conditioner-175ml-b0b6y3fnv7
biotique-morning-nectar-flawless-skin-moisturiser-b006nvdwge
loreal-paris-total-repair-5-shampoo-650ml-b00d42xlgg
atom-xs-wall-mounted-stature-meter-2m-b08znm423q
dubstep-pop-1200-portable-bluetooth-speaker-12w-b0fcfwgb8v
havells-reo-bldc-1200mm-5-star-rated-ceiling-fan-air-flow-B0GGRM
apply-5-coupon-pond-s-pure-detox-face-wash-200-g-daily-exfoliating-bri-b08pq6
atomberg-renesa-halo-smart-1400mm-bldc-ceiling-fan-with-iot-remote-bee-5-star-hi-B0F544
vaseline-deep-moisture-body-lotion-for-dry-skin-cushion-soft-skin-with-ceramides-b08m4t
74-off-vaseline-sun-protect-spf-30-body-lotion-600ml-242-B0CVMW
ifb-187l-5-star-advanced-inverter-direct-cool-single-door-refrigerator-with-30-h-b0gw2j
66-off-boroplus-body-lotion-128-B07VV5
boat-aavante-2-0-150-2-0-ch-16w-signature-sound-rgb-leds-dual-full-range-drivers-b0f5bc2161
pond-s-serum-boost-sunscreen-spf-55-with-niacinamide-c-100g-b0bv23kfgy
jbl-mini-ultra-wireless-bluetooth-speaker-b0ghhvs81t
lakme-retinol-advanced-renewal-day-creme-b00fvugvpm
everyuth-naturals-sun-care-berries-body-lotion-500ml-4d7w
havells-vertex-neo-25l-4-star-storage-geyser
organic-moringa-powder
amazon-brand-presto-dishwash-bar-pudina-200g-x-5--removes-tough-grease--fresh-pudina-fragrance--gentle-on-hands
double-cleanser-makeup-and-spf-remover-face-wash-b07k7c
lakme-blush-and-glow-jelly-face-wash-150-g-b0gsz2phqf
zebronics-pixaplay-63-plus-native-1080p-smart-projector-7000-lumens-b0hcnnswb5
havells-1000w-hair-dryer-2-temperature-settings-b0h5l55gjy
dell-original-65w-19-5v-laptop-charger-4-5-mm-pin-mgjn9-b01ehb38yc
lifelong-llsm120g-classic-pro-750w-4-slice-sandwich-maker-b08lvvtgzk
gm-1000w-immersion-water-heater-rod-b0b7nm8mvl
```

## Housekeeping

- `reports/sitemon-2026-11-29.md` was misdated because 5:30 was added twice. It was renamed to `sitemon-2026-11-28t.md`, with its title and its posts-per-day line corrected. The real time is 19:17 IST on 11-28, which `date -u` and the prod `Date:` header (13:47 GMT) agree on.

## CEO audit (about 19:17 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.15s, `/offers` 0.10s, `/blog` 0.62s, `/sitemap.xml` 0.05s, `/feed.xml` 0.09s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,176 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17782 / 17760 | OK. The cursor is moving: it was 17750 at sitemon 11-28t |
| Posts on 11-28 (IST) | 2 (#643, #644) / coverless 0 / missing SEO fields 0 | OK |
| Unpushed commits | 0 before this report | OK |
| Still open | SCHEMA-AUDIT reports for 11-26 and 11-27 are missing (next run 11-29 04:39). 11-26 IST had 0 posts (outage gap). The deploy script builds web before restarting rd-api. The Telegram roster is down to about 5 of 13 active groups | Carried |
