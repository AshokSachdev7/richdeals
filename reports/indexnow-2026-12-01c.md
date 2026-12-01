# INDEXNOW tick: 2026-12-01c (about 13:17 IST)

**Result:** **HTTP 200 for 65 urls**: 62 slugs plus 3 hubs (`/`, `/offers`, `/sitemap.xml`). Sent in slug mode of `apps/api/scripts/indexnow-ping.mjs`, which printed `DONE: IndexNow -> HTTP 200 for 65 urls`.

## Window

2026-12-01T01:46:17Z → 2026-12-01T07:47:00Z (07:16 → 13:17 IST), starting where 12-01b ended. Same collector as 12-01b with the window moved (scratchpad only, not committed). It picks up:

- new LIVE deals, by `createdAt`;
- repriced LIVE deals, by `PriceHistory.postedAt` (never `Deal.updatedAt`, which is the click counter);
- posts, by `createdAt` or `updatedAt`.

Each ingest tick already pinged its own batch; this sweep re-sends the whole window as a catch-all.

| Bucket | Count | IDs |
|---|---|---|
| New LIVE deals | 56 | #18071–#18126 (tg-monitor, DesiDime 12-01, IFS ingest 12-01) |
| Repriced LIVE deals | 6 | #952, #1110, #2287, #3262, #14231, #15484 |
| Posts | 0 | Today's 2 posts were created before the window and pinged at insert |

## Slugs pinged (62)

```
arrow-sport-men-slim-fit-checkered-casual-shirt-black-shthezfhqymxrzgg
sturlite-ray-22-watt-led-batten-6500k-b0d2ngzxmj
prime-deals-2-in-1-bulldozer-excavator-construction-toy-b08rwfjltz
himalaya-erina-ep-shampoo-500-ml-scavon-spray-100-ml-combo-b07s8nmkmn
truesilver-925-sterling-silver-cuban-link-chain-men-24-inch-b0cmzskb5p
healthgenie-smart-bmi-body-fat-weighing-scale-b0f7r13w21
amazon-basics-10000mah-35w-power-bank-built-in-usb-c-cable-b0fcxyn4t2
spykar-women-sweatshirt-baby-pink-b0ch833vg5
3-stage-manual-knife-sharpener-kitchen-b0dmwfkf3c
spray-mop-360-rotating-head-microfiber-pad-b0hd6p99cf
spotzero-by-milton-carpet-duster-aqua-green-b075xsvltm
chakaachak-eazo-multipurpose-wiper-b0c8nprh7z
lifelong-spray-mop-stainless-steel-handle-b0fhh4ydjx
hrx-parabola-3-piece-hard-shell-luggage-set-black-b0hhpbqkpb
reebok-men-sole-atlas-flip-flops-red-sffhctzzqzjhzn97
skybags-vesper-40l-laptop-backpack-bkph2ttakncg7wz7
american-tourister-sigma-34l-laptop-backpack-bkphp2sgqeagqg5f
lifelong-trim-ez-cordless-beard-trimmer-men-b0fkbmb6nw
lakme-absolute-blur-perfect-matte-face-primer-b01gt8jsh2
himalaya-fur-glow-pet-shampoo-200ml-b01ifd4vcq
himalaya-erina-fresh-rinse-free-pet-dry-shampoo-150ml-b0gq9s911n
united-colors-of-benetton-lightweight-plastic-water-bottle-b0h1m4jw17
solimo-75-percent-blackout-window-curtain-5-ft-b0brkpj6h6
atomberg-zephyr-4j-nutri-blender-b0hgfdn1pp
kabello-kids-soft-wool-hand-gloves-multicolour-b08khflt8x
spykar-men-blue-printed-full-sleeve-shirt-xl-b0csyynnzc
sounce-webcam-privacy-cover-laptop-phone-b0fq5hghlz
himalaya-erina-coat-cleanser-dogs-450ml-b00p7pr4f2
lifelong-unisex-gym-duffle-bag-microfiber-towel-b0fnwc6cd4
kamiliant-american-tourister-selva-trolley-bag-set-of-3-b0gswn8rhx
boldfit-3-star-40-plus-table-tennis-balls-b0d1cpgsm3
lifelong-22l-carbon-steel-digital-safe-locker-b0b2sjp5ml
sattva-classic-teardrop-bean-bag-cover-xxxl-navy-blue-b00wm6xla6
nike-brown-man-deodorant-200ml-b00v30ce32
milton-marine-900-stainless-steel-water-bottle-880ml-black-b0fgxjq9kf
comfyhug-hot-cold-gel-pack-pack-of-2-b0gc64wl65
alan-jones-women-fluffy-fleece-full-zip-jacket-b0cn3fys9y
wd-40-multipurpose-spray-b07fchcqcw
flexnest-adjustable-foldable-gym-bench-250kg-b0d941vnh5
duracell-1616-coin-battery-pack-of-5-b0bpgw19yn
hp-240-bluetooth-wireless-mouse-b09kbjk9lk
fixderma-shadow-invisible-serum-sunscreen-spf-50-b0dry7kwqg
symbol-girls-puffer-jacket-b0f8vqhzzb
wipro-garnet-10w-b22-led-bulb-b0br3vkc3f
portronics-ping-u-usb-wireless-doorbell-eblhrss9zyrutnhx
halonix-14w-rechargeable-emergency-inverter-led-bulb-pack-of-10-b0dv3w1jj5
sanfe-quick-fix-hair-eyebrow-touch-up-kit-b0fh9tr74c
leatherkraft-derby-shoes-lace-fastening-b0f1ptn814
funblast-space-theme-milk-mug-kids-390ml-b0g1bjghxq
opentech-privacy-tempered-glass-samsung-galaxy-s24-ultra-b0fcy5mvz6
luvcraft-meditating-monk-buddha-backflow-incense-holder-b07zcbc5l3
himalaya-erina-puppy-shampoo-conditioner-200ml-b09d2zc8fj
glun-black-grey-rectangle-laundry-hamper-bag-b0h3pwbh4j
lakme-9to5-primer-glossy-nail-colour-summer-blue-b0926715lj
lifelong-stainless-steel-water-bottle-950ml-b0f6d4c15n
lifelong-105-pcs-electric-cordless-screwdriver-kit-b0gmgylmql
samsung-galaxy-45w-travel-adaptor-without-cable-black-B0DSFT
set-wet-perfume-for-men-ice-fire-100ml-x-2-packs-long-la-B0F6D5
disano-classic-crunchy-peanut-butter-924g-25g-protein-b0bfdjndbt
smart-and-handsome-face-wash-150g-instant-brightening-b0b4gyz4fr
bajaj-prohot-5l-instant-water-heater-3kw-b0h4rsrsb5
milton-mini-fun-treat-kids-tiffin-box-650-ml-light-yellow-b09zbdx3pg
```

## CEO audit (about 13:18 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals` all 200 | OK |
| LIVE / PENDING_REVIEW | 17,503 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal / broadcast cursor | #18126; cursor 18126 = DB max | OK |
| Posts | 519, 0 coverless, 0 SEO-less. 12-01 IST = 2, meets the rule | OK |
| Crons | 9 / 9 (SITEMON 12-01n) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead. The thumb-id fallback recovered 15 of 46 ids in ingest 12-01g.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
