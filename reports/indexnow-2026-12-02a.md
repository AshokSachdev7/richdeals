# INDEXNOW tick: 2026-12-02a (about 01:16 IST)

**Result:** **HTTP 200 for 89 urls**: 86 slugs plus 3 hubs (`/`, `/offers`, `/sitemap.xml`). Sent in slug mode of `apps/api/scripts/indexnow-ping.mjs`, which printed `DONE: IndexNow -> HTTP 200 for 89 urls`.

## Window

2026-12-01T13:46:20Z → 2026-12-01T19:46:15Z (19:16 → 01:16 IST), starting where 12-01d ended. Same rules as before: new LIVE deals by `createdAt`, repriced LIVE deals by `PriceHistory.postedAt` (never `Deal.updatedAt`, which is the click counter), and posts by `createdAt` or `updatedAt`. Each ingest tick already pinged its own batch; this sweep re-sends the whole window as a catch-all.

| Bucket | Count | IDs |
|---|---|---|
| New LIVE deals | 65 | #18182–#18246 (tg-monitor, DesiDime, IFS ingest 12-01k → 12-02a) |
| Repriced LIVE deals | 20 | #352, #1014, #1550, #2199, #2209, #2786, #3405, #3666, #7671, #8699, #9583, #10173, #10203, #10405, #10599, #10617, #11562, #12229, #13228, #14992 |
| Posts | 1 | #652 `/blog/collapsible-wardrobe-vs-plastic-almirah-for-rented-rooms-india` |

## CEO audit

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW / EXPIRED | 17,623 / 0 / 473 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18246 | OK |
| Posts | 520, 0 coverless, 0 SEO-less. 12-01 IST = 2; 12-02 IST = 1 at 01:16, CONTENT-SEO next about 06:39 | OK |
| Unpushed commits | 0 before this report | OK |

## Slugs pinged (86)

```
yfl-home-blendlab-pro-2-0-1200w-mixer-grinder-b0dhkwf95w
solimo-ceramic-coffee-mugs-380ml-set-of-2-sky-blue-b0cyh7k3dh
rupa-jon-mens-half-sleeve-cotton-vest-pack-of-3-b01n286ymm
engage-ocean-zest-deodorant-spray-men-150ml-b08wjqn9v9
atomberg-renesa-400mm-bldc-pedestal-fan-remote-b09t757fcs
aqueria-anti-dandruff-shampoo-875ml-b0hm87gfp5
adofys-waterproof-dive-housing-gopro-hero-9-13-b0941833rb
go24-pexpo-stainless-steel-fridge-water-bottle-1-litre-b0drcvz7h9
all-purpose-floor-tile-cleaner-500ml-pack-of-2-b0f9pqmjfn
morisons-baby-dreams-soft-baby-wipes-80-pack-of-6-b0cgxpgnkf
black-knitted-winter-gloves-unisex-full-finger-b0ht3qcn76
milton-oscar-1000-pet-water-bottle-set-of-6-red-b077spf7wc
geonix-coolz-1fan-laptop-cooling-pad-b0gnkfgjz6
silicone-scar-sheets-tape-roll-1-5m-b0h3szh66p
7-running-horses-wooden-key-holder-om-b0hsy717hf
himalaya-gentle-baby-soap-75g-buy-6-get-2-free-b0dy4qs964
nivea-express-hydration-body-lotion-400ml-b006lx9wcm
longway-superb-15l-5-star-storage-water-heater-b0d97qlqmp
butterfly-cordial-2l-3l-pressure-cooker-combo-b08rwysk6p
punnkfunnk-beat-pro-bluetooth-speaker-rgb-b0gs1slwnf
the-souled-store-solids-powder-blue-pullover-b0cpm9jk95
luvlap-milky-soft-baby-shampoo-400ml-b0fgjs4mcr
luvlap-baby-wash-400ml-b0fgxk8dr7
bsb-home-280-gsm-micromink-embossed-double-bed-blanket-b0hfryfm6k
razer-basilisk-v3-wired-gaming-mouse-b097f8h1mc
philips-20000mah-22-5w-power-bank-slate-black-b0fjltyxnd
borosil-250ml-drinking-glass-set-of-2-b0h1cmqdcf
ankoda-wired-stereo-earphones-with-mic-b0h9htsxjj
yogabar-plant-protein-powder-1kg-pslhebmhraczvbcz
safari-slate-19-inch-leather-backpack-black-b0hjd7bkw7
shoe-cleaning-wet-wipes-160-pack-b0gqtnvhgq
bsb-home-155gsm-printed-double-bed-quilt-charcoal-grey-b0hnkdfsnq
mollishomes-reversible-microfiber-double-comforter-ocean-green-b0hf7tc11f
homekart-double-ply-mink-blanket-4-5kg-royal-blue-b0hfjy2k36
adidas-mens-elate-m-running-shoes-grey-b08fztwv39
boat-aavante-bar-prime-da750-dolby-atmos-soundbar-acchp3tkukthnqzf
mcaffeine-deo-de-tan-body-wash-combo-b0gvsp9h24
beardo-dark-side-abyss-perfume-for-men-100ml-b0hbc36b3z
lify-17l-water-resistant-laptop-backpack-b0gttt35sk
sumiko-2-piece-travel-mini-pill-organizer-b0fwkkc8ng
timex-essex-mens-analog-watch-tw2w9270-b0f2g8yz3h
solimo-8-rack-multipurpose-shoe-clothes-rack-b0b9811kst
pigeon-infrared-cook-grill-2000w-cooktop-b0cv11xtcv
lifelong-cuppy-kids-piano-keyboard-with-microphone-b0dwxn141y
casio-enticer-ltp-sn5ygl-2a-womens-analog-watch-wathdezrmacddhxp
stony-brook-nasher-miles-crystal-55cm-cabin-trolley-stchff3vkbqvpdjm
cello-aluminium-nonstick-gas-sandwich-toaster-b07yq5sn4h
solimo-round-stackable-container-set-1900ml-4-b0bxwqbfxs
flash-tech-pro-adjustable-inline-skates-kids-light-up-wheels-red-b0h5r3b54d
engage-brazilian-maracuja-wine-eau-de-parfum-women-50ml-b0g25mtzd3
casio-vintage-a168xes-1bdf-unisex-digital-watch-black-dial-d306-b0c8fy7c29
the-man-company-black-edt-perfume-men-100ml-pergueamnkdk593k
goldmedal-glazz-15w-round-recessed-led-downlight-b0cx8zclmf
wildhorn-sling-crossbody-chest-bag-b0cvbf2ljg
korean-deep-collagen-overnight-hydrogel-mask-pack-of-2-b0hllfsz63
evm-512gb-2-5-inch-sata-internal-ssd-b09w2zwlnq
frenchware-400ml-vegetable-chopper-peach-b0ccxvf3wn
schneider-268l-2-star-convertible-frost-free-fridge-srf-2822cms-b0hk857d68
shatras-front-load-liquid-detergent-floor-cleaner-combo-b0h2k41csk
biotique-cado-avocado-body-massage-oil-200ml-b0099pvnhg
nippo-bolt-rechargeable-mosquito-racquet-b0hrvb2j84
park-avenue-ultimate-grooming-kit-9-in-1-b0gv4ftglw
expresso-stainless-steel-bottle-400ml-silver-b09qqmld7q
ortho-care-joint-support-capsules-60-b0gy28x191
yogabar-rolled-oats-1kg-jar-b0914xmqj6
everyuth-aloe-vera-cucumber-gel-150g-pack-of-3-deal
nivea-aloe-protection-body-lotion-400-ml-uva-uvb-filters-B085LZ
havells-1200mm-ambrose-bldc-motor-ceiling-fan-remote-controlled-high-air-deliver-b0bhjf11tv
gigabyte-h610m-h-v2-motherboard-supports-intel-core-14th-cpu-b0csph8l
vaseline-cocoa-glow-body-lotion-600ml-65-off-amazon
prestige-apex-blendo-500-watt-mixer-grinder-with-4-2302
dove-intense-repair-shampoo-650ml-b00cq41je4
mivi-fort-s80-80w-bluetooth-soundbar-with-dual-subwoofers-accgrha8e3jxmdzn
dabur-almond-hair-oil-580ml-damage-protection
lakme-vit-c-brilliance-day-cream-50gm
amazon-brand-solimo-dinner-set-stainless-steel--set-of-6--solid-mirror-finish--silver-pack-of-2
philips-tah4050-wireless-bluetooth-headphones-40mm-drivers
dabur-dant-rakshak-ayurvedic-toothpaste-700g
crompton-dyna-ray-40w-led-bulb-b22-4000-lumens-pack-of-1-b078wwhz72
cello-discovery-pro-1000w-juicer-mixer-grinder-3-jars-b0fg34
pulgos-universal-travel-adapter-6a-socket-b0hctlzb7p
milton-steel-seal-750-airtight-bpa-free-modular-container-set-of-2-750-ml-each-b0g34z8zp2
tata-classic-instant-coffee-200g-pouch-chicory-mix-b09vgrncj7
safari-thrive-36l-school-backpack-b097gchtm4
halonix-jazz-6w-recessed-led-downlighter-3-inch-cutout-b0dkxpy15y
blog/collapsible-wardrobe-vs-plastic-almirah-for-rented-rooms-india
```
