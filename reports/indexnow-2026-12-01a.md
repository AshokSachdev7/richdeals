# INDEXNOW tick: 2026-12-01a (about 01:16 IST)

**Result:** **HTTP 200 for 51 urls** (48 slugs plus 3 hubs: `/`, `/offers`, `/sitemap.xml`). Slug mode of `apps/api/scripts/indexnow-ping.mjs`, output `DONE: IndexNow -> HTTP 200 for 51 urls`.

## Window

2026-11-30T13:46:18Z → 19:46:16Z (19:16 → 01:16 IST), starting where 11-30d ended. Collector `apps/api/_inx1201a.cjs` (temp, not committed): new LIVE deals by `createdAt`, repriced LIVE deals by `PriceHistory.postedAt` (never `Deal.updatedAt`, which is the click counter), posts by `createdAt` or `updatedAt`.

| Bucket | Count | IDs |
|---|---|---|
| New LIVE deals | 38 | #18032 → #18069 (tg-monitor, desidime, ingest 11-30 k–x and 12-01a) |
| Repriced LIVE deals | 9 | #839, #5175, #5468, #7689, #8472, #10938, #11562, #14392, #18017 |
| Posts | 1 | #650 `polarized-vs-uv400-sunglasses-which-to-buy-india` (blog 12-01a, already pinged at insert; re-sent here) |

## Slugs pinged (48)

```
cuisinart-advantage-12-piece-knife-set-multicolor-b00flq4ee6
pigeon-stovekraft-trip-multi-cook-kettle-600w-0-8l-b0dcgglmdn
travel-soap-case-with-lid-leakproof-bar-soap-holder-b0h41clb1k
radha-krishna-wall-mounted-key-holder-hooks-b0hl6d6zzp
waterproof-pvc-floral-table-cover-60x40-b0hdztgkfm
boat-rockerz-430-gen-2-wireless-headphones-b0hfs61ff4
jack-jones-men-printed-slim-fit-casual-shirt-b0bm3d3vqw
gap-men-regular-fit-floral-print-short-sleeve-shirt-b0ffhcdfdc
gap-men-embroidered-crew-neck-full-sleeve-sweatshirt-b0g2rhg2kf
self-adhesive-transparent-wall-hooks-pack-of-10-b0gzk49lqq
zebronics-120w-soundbar-subwoofer-hdmi-arc-b0dwwy1fvv
nu-republic-dread-chill-mobile-gaming-cooler-b0f3lk3xwq
the-sack-co-canvas-tote-bag-women-b0f7fbld57
pure-cotton-dhoti-kurta-set-kids-boys-b0ckrc7v6w
long-handle-microfiber-ceiling-fan-duster-extendable-pole-b0fljkwtj7
kolorfish-car-windshield-sun-shade-umbrella-b0c6288shz
murphy-stellar-10w-led-flood-light-cool-white-b0fm48txl1
lifelong-adjustable-doorway-pull-up-bar-b0hn7v7vw4
hddify-hair-oil-applicator-comb-b0hptfh4zl
oneplus-half-in-ear-wired-digital-earphones-lite-type-c-white-b0gl8dyjyf
milton-cube-2-lunch-box-300-ml-set-of-2-red-b07szwx22p
palvit-microfibre-cushion-pack-of-5-abstract-plwgte9pzxr5fg8g
louis-philippe-mens-slim-fit-pique-cotton-polo-t-shirt-b0d4vq5ndd
amazon-basics-20000-mah-35w-pd-power-bank-black-b0gmq18v6z
mivi-duopods-oris-ai-enc-bluetooth-earbuds-matte-black-acchjffptvjmftgw
zebronics-juke-bar-9451-600w-dolby-audio-soundbar-acch2z7rfhefnpsp
samsonite-virtuosa-weekender-bag-ss-149197-1627
10x-angle-valve-2-in-1-ac-9090-full-brass-15mm-b07m6hylxz
milton-pacific-1000-pet-bottle-1-litre-set-of-6-purple-b07d9gvs1q
boldfit-full-sleeve-colorblock-men-sports-jacket-jckhphpxqgyg2f4s
fastrack-wayfarer-sunglasses-green-58-mm-sglf79dqr8nqat2w
kamiliant-american-tourister-vector-x-30-l-laptop-backpack-black-bkphns8zumhunnuf
wildcraft-daredevil-43-l-laptop-backpack-grey-black-bkpfejkc9epkbmzg
wildcraft-seek-30-l-laptop-backpack-red-bkpf7av5b4uvzjbq
stagg-sgc6-standard-instrument-cable-6-m-b003sozxne
sunbean-nicamalai-gourmet-coffee-capsules-nespresso-compatible-b0cb6sgrz6
gleva-facial-ice-roller-silicone-ice-mould-face-eyes-b0ckbnh2sk
boat-aavante-bar-490-10w-bluetooth-soundbar-b0ch3g9vr2
amazon-basics-20000-mah-power-bank-22-5w-B0D96H
nuuk-ren-go-cordless-car-home-vacuum
saffola-millet-muesli-crunchy-flavour-pops-199
toshiba-32-inch-hd-ready-smart-led-tv-32v35rp
zebronics-gt610-2gd3-with-pcie-20multiconnectivity-hdmi-dvi-vgahigh-efficiencyheatsink-with-fanpcieddr3sdram2-gb-rs-1799-amazon
cadlec-cookease-2000w-induction-cooktop-b0fhqb7hxr
milton-steel-seal-750-airtight-bpa-free-modular-container-set-of-2-750-ml-each-b0g34z8zp2
boat-bassheads-900-wired-on-ear-headphones-b074zf7pvz
asus-nuc-14-essential-nuc14mnk-b-barebone-mini-pc-n150-b0fh51d583
blog/polarized-vs-uv400-sunglasses-which-to-buy-india
```

## CEO audit (about 01:16 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.21s, `/offers` 0.08s, `/blog` 0.57s, `/sitemap.xml` 0.07s, `/feed.xml` 0.08s, `/api/deals` 0.10s, all 200 | OK |
| LIVE / PENDING_REVIEW | 17,446 / 0 | OK |
| LIVE null price / null image | 0 / 0 | OK |
| Newest deal | #18069 (ingest 12-01a) | OK |
| Broadcast cursor | 18069 = DB max | OK |
| Posts | 518, 0 coverless, 0 SEO-less. 12-01 IST = 1; CONTENT-SEO adds the second at about 06:39 IST | OK |
| Session crons | 9/9 (sitemon 12-01b) | OK |
| Unpushed commits | 0 before this report | OK |

## Still open (carried)

- The IFS redirector is dead (0 of 83 in ingest 12-01a). The thumb-id fallback covers part of it.
- #2012: broken Flipkart URL (un-pinned, noindex).
- The deploy script builds web before restarting rd-api.
- Only about 6 of 13 Telegram groups are active.
- Prod has no REVALIDATE_SECRET. This touches credentials, so it is the owner's call.
