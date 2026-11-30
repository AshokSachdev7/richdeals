# INDEXNOW tick: 2026-11-30c (about 13:16 IST)

**Result:** **HTTP 200, 45 URLs.** That is 42 slugs plus 3 hubs (`/`, `/offers`, `/sitemap.xml`). The ping ran in slug mode with `node apps/api/scripts/indexnow-ping.mjs <slugs>`; `--paths` was not used.

## Window

The window covers 2026-11-30T01:46Z to 2026-11-30T07:46Z (07:16 to 13:16 IST). It starts exactly where indexnow 11-30b ended. Collector: `apps/api/_inx1130c.cjs`, which is the 11-30b collector with the window moved.

| Bucket | Count | How it was selected |
|---|---|---|
| New LIVE deals | 33 | `createdAt` falls in the window and the deal is LIVE: #17956 to #17988, from the tg-monitor, desidime 11-30g and ingest 11-30g ticks |
| Repriced LIVE deals | 9 | The deal has a `PriceHistory.postedAt` row in the window, is LIVE and is not new: #573, 1829, 5307, 7951, 9038, 10653, 12858, 15081, 17654. `Deal.updatedAt` was not used because it is the click counter |
| Posts | 0 | No post was created or updated in the window. #649 was created at 06:43 IST, before the window, and was pinged in 11-30b |

Most of these deals were already pinged in their own batches. This tick is the catch-all re-ping.

## Slugs pinged (42)

```
ilife-a30-lidar-robot-vacuum-mop-b0cpvsklk1
arrow-mens-cotton-round-neck-sweatshirt-b0cl6y79vg
asics-patriot-13-mens-running-shoes-b0cyt32by6
samsung-galaxy-watch-3-45mm-bluetooth-b097yr2rcv
attro-oxy-1000ml-motivational-water-bottle-b0dbzzdbzf
zebronics-juke-bar-100a-soundbar-subwoofer-b0bjpvvvrn
oneplus-nord-ce6-8gb-256gb-lunar-pearl-b0gwlv615m
ergonomic-travel-neck-pillow-car-b0d6kgxspv
ganesh-tiara-stainless-steel-food-container-handle-spoon-b0f2j1lx6v
frenchware-non-stick-silicone-spatula-turner-black-b0b31sv1nf
libas-printed-cotton-night-suit-rust-b0flwr26w7
reebok-stride-runner-mens-running-shoes-classic-maroon-b0c9czg3m5
adidas-air-glowrun-mens-running-shoes-blue-white-red-b0f638n9sx
caprese-donald-medium-sling-bag-women-burgundy-b0h41cc25d
sovely-digital-finger-ring-tally-counter-led-b0hfks64qn
tommy-hilfiger-berlin-77cm-hard-check-in-luggage-grey-b0cvqgyx3l
gap-mens-t-shirt-olive-b0ffhhsc4h
tommy-hilfiger-mens-t-shirt-bahama-green-b0gsqlmqtd
biotique-eggplex-keratin-protein-shampoo-300ml-b0c3zxvvg3
boroplus-daily-glow-body-lotion-niacinamide-b0gghn7z4v
milton-prime-500-water-bottle-470ml-brown-b0d73pgl4q
gap-men-skinny-fit-mid-rise-jeans-navy-b0f3ndjyqg
spotzero-by-milton-comfy-super-cloth-brush-aqua-green-b071hwxb7h
levis-mens-505-straight-fit-mid-rise-jeans-mid-indigo-b0gc77ty5w
timex-analog-womens-watch-white-dial-b0dtqzf6dt
rr-signature-centrino-5l-instant-water-heater-b0fttc4z9r
wild-stone-forest-spice-perfume-for-men-100ml-b08tgwlk5w
go24-pexpo-stainless-steel-water-bottle-750ml-chromo-silver-b0b2p36m85
wipro-garnet-9w-led-bulb-b22-cool-day-white-b00lo6wcfa
ant-esports-ps400-power-strip-4-socket-3m-b0df5klwpr
premiumav-tr-1-mst-783-desktop-power-cable-b07h5ykk23
circle-furious-glass-360-argb-mid-tower-cabinet-b0d29fqf1x
wipro-14w-b22-wifi-smart-led-bulb-music-sync-b0gjd4x8wy
crompton-laser-ray-smile-24w-led-batten-warm-white-pack-of-2-B09NK8
classmate-drawing-notebook-soft-cover-40-pages-275x347mm-unruled-B00PC7
lifebuoy-ice-bath-soap-combo-pack-of-5-125g-each-for-rapid-heat-relief-with-menthol-and-cool-sense-actives-refreshing-fragrance-designed-for-indian-summer-for-men-and-women
go24-pexpo-bistro-pro-isi-certified-stainless-steel-fridgesports-water-bottle-750ml-silver--single-wall--leakproof-water-bottle-for-home-office-gym-school
rr-signature-opul-air-1200mm-bldc-underlight-ceiling-fan-with-100-pure-copper-motor-35w--350-rpm-high-speed--remote-control--led-light--3-light-modes--3-year-warranty-pine-wood
lakme-blush-and-glow-jelly-face-wash-150-g-b0gsz2phqf
boldfit-stainless-steel-water-bottle-1-litre-leak-proof-with-handle-b0fcfc9ztv
gm-1000w-immersion-water-heater-rod-b0b7nm8mvl
himalaya-total-care-baby-pants-diaper-xxl-44-b0h6bhm738
```

## Freshness

| Check | Result |
|---|---|
| IndexNow | `DONE: IndexNow -> HTTP 200 for 45 urls` |
| Sitemap | ISR (30 min). The deals child carries only the top-100 pinned set by design, so new rows are not expected in it |
| `llms.txt` | Force-dynamic, carries every LIVE deal immediately |

## CEO audit (about 13:17 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.25s, `/offers` 0.10s, `/blog` 0.50s, `/sitemap.xml` 0.06s, `/feed.xml` 0.10s, `/api/deals` 0.11s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,365 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17988 (16 min old, ingest 11-30g) | OK |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead, so the thumb-id fallback recovers few cards | Carried |
