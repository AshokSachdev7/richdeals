# INDEXNOW tick: 2026-11-30d (about 19:16 IST)

**Result:** **HTTP 200 for 52 urls** (49 slugs plus 3 hubs: `/`, `/offers`, `/sitemap.xml`). Slug mode of `apps/api/scripts/indexnow-ping.mjs`, output `DONE: IndexNow -> HTTP 200 for 52 urls`.

## Window

2026-11-30T07:46:30Z → 13:46:18Z (13:16 → 19:16 IST), starting where 11-30c ended. Collector `apps/api/_inx1130d.cjs` (temp, not committed): new LIVE deals by `createdAt`, repriced LIVE deals by `PriceHistory.postedAt` (never `Deal.updatedAt`, which is the click counter), posts by `createdAt` or `updatedAt`.

| Bucket | Count | IDs |
|---|---|---|
| New LIVE deals | 43 | #17989 → #18031 (tg-monitor 11-30 r/s, desidime 11-30 h–j, ingest 11-30 h–j) |
| Repriced LIVE deals | 6 | #5965, #6340, #11694, #12625, #16414, #16936 |
| Posts | 0 | 11-30 posts #648/#649 were created before the window, no edits since |

## Slugs pinged (49)

```
baby-go-cotton-footed-baby-romper-pack-of-2-white-b0ff1zwjbb
adidas-rayrun-m-mens-running-shoe-night-sky-b0c4ps7ljn
fastrack-jupitor-r2-smart-watch-b0ddqbcm3z
bajaj-prohot-5l-instant-water-heater-b0h4ryxr64
boat-airdopes-219-tws-earbuds-b0fc2yfsn4
asics-gel-venture-11-running-shoes-b0h4mh316x
lakme-eyeconic-regime-kit-kajal-eyeliner-mascara-b0g59sjj5m
beardo-strong-hold-hair-spray-for-men-192ml-b07qbcbz4r
beardo-ultraglow-face-wash-niacinamide-vitamin-c-b082wt7cp6
rr-signature-vento-grill-150mm-exhaust-fan-white-b0f9fsh8bh
milton-hexa-pet-storage-jar-set-of-3-270ml-brown-b0cb46r816
vw-32-inch-pro-series-hd-ready-smart-qled-google-tv-vw32f1-b0f8bt3tqw
beardo-ultraglow-spf-50-body-lotion-for-men-250-ml-b09mj4l2mm
binaca-pears-mens-white-cotton-sleeveless-vest-pack-of-5-b0d2kvq1zr
hap-kings-mens-white-round-neck-sleeveless-cotton-vest-pack-of-5-b01hs45umi
selvel-gold-foil-clear-airtight-containers-set-of-3-b0cvl7mwsh
milton-micro-meal-mega-lunch-box-3-steel-containers-blue-b0d8pql3gw
babygo-cooking-fun-pretend-kitchen-play-set-b0dpcszzfb
kenstar-jacuzzi-neo-5-5l-instant-water-heater-3000w-white-b07tpwv4zz
appucoco-adjustable-foldable-metal-mobile-phone-stand-b0gcwyhjjg
r3set-natural-pain-relief-spray-30-ml-b0dskhg8f9
wipro-garnet-3w-slim-cob-downlight-6500k-pack-of-4-b0f3pfmdxk
symbol-thermal-wear-set-for-men-top-and-bottom-white-b0dc68fgxs
self-adhesive-heel-grips-liner-cushion-inserts-2-pairs-black-b0hjcrg71x
ceramic-bowl-set-of-2-150-ml-ivory-white-b0f1tv315h
puma-speedcat-plus-quilted-sneaker-b0fvm66r56
milton-steely-prime-insulated-tiffin-box-500ml-b09ydcrsft
lenskart-blu-zero-power-blue-cut-computer-glasses-b093xcz9tp
asus-nuc-14-essential-nuc14mnk-b-barebone-mini-pc-n150-b0fh51d583
amazon-basics-8-in-1-usb-c-hub-4k-hdmi-ethernet-b0ckw71qpf
philips-12w-dimmable-led-bulb-b22-pack-of-4-b0ghp8g83f
miraggio-elinor-hobo-handbag-b0gn2hjsfx
jaipuri-single-bed-cotton-bedsheet-pillow-cover-grey-b0gf26lfs1
hp-cs10-g2-wireless-mouse-keyboard-combo-b0h42dyk8r
stuffcool-klick-10000mah-magnetic-wireless-power-bank-20w-b0hjv9dwjl
stuffcool-major-ultra-20000mah-65w-laptop-power-bank-b0d5jkbjtq
ambrane-aeroflow-01-cordless-electric-air-duster-blower-b0hdp3hxn2
home-centre-saga-metal-standing-full-length-mirror-black-b0g4dcgksn
zebronics-party-speaker-150w-auracast-wireless-mic-b0ftz4l8g3
electric-hot-water-bag-pain-relief-b0hnscp48c
bsb-home-reversible-microfiber-comforter-double-b0ffgt7xgt
boldfit-full-sleeve-solid-men-puffer-jacket-jckhphpxjfzsmdn5
skytone-stainless-steel-kitchen-scissors-b0d4qd6ckd
bajaj-classico-sleek-deco-5s-1200mm-bldc-ceiling-fan
cello-crystal-1l-water-bottles-set-of-6
milton-new-meal-combi-lunch-box-with-tumbler-b09h357c9m
milton-snack-box-small-350-ml-insulated-steel-lunch-box-beige-b0f6v8vqqn
milton-nutri-stainless-steel-insulated-lunch-box-2-x-320-ml-red-b07d5h1mcb
dabur-chyawanprash-awaleha-900g-with-jaggery-no-added-sugar-b0bgnxg9nw
```

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 52 urls` |
| Sitemap | ISR (30 min). The deals child carries only the top-100 pinned set by design, so new rows are not expected in it |
| `llms.txt` | Force-dynamic, carries every LIVE deal immediately |

## CEO audit (about 19:17 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 (re-probed this tick) | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,408 / 473 / 0 / 0 / 0 (SITEMON 11-30t, 19:07 IST) | OK |
| Newest deal | #18031 (ingest 11-30j) | OK |
| Broadcast cursor | 18031, matches the DB max | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Crons | 9/9 (SITEMON 11-30t) | OK |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers few cards | Carried |
