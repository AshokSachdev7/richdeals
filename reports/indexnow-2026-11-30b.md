# INDEXNOW tick: 2026-11-30b (about 07:16 IST)

**Result:** **HTTP 200, 30 URLs.** That is 27 slugs plus 3 hubs (`/`, `/offers`, `/sitemap.xml`). The ping ran in slug mode with `node apps/api/scripts/indexnow-ping.mjs <slugs>`; `--paths` was not used.

## Window

The window covers 2026-11-29T19:46Z to 2026-11-30T01:46Z (01:16 to 07:16 IST). It starts exactly where indexnow 11-30a ended. Collector: `apps/api/_inx1130b.cjs`.

| Bucket | Count | How it was selected |
|---|---|---|
| New LIVE deals | 12 | `createdAt` falls in the window and the deal is LIVE: #17944 to #17955, from tg-monitor 11-30b and the early-morning desidime and ingest ticks |
| Repriced LIVE deals | 14 | The deal has a `PriceHistory.postedAt` row in the window, is LIVE and is not new: #1489, 2321, 2479, 2510, 2971, 3142, 3492, 3721, 3992, 4030, 4031, 4032, 4065, 4207. Most are the top-100 repins from seo-audit-fix 11-30. `Deal.updatedAt` was not used because it is the click counter |
| Posts | 1 | #649, passed as `blog/<slug>` so that slug mode maps it to `/blog/...` |

The new deals and the post were already pinged in their own batches. This tick is the catch-all re-ping.

## Slugs pinged (27)

```
sony-ult-field-1-wireless-30w-bluetooth-speaker-b0cxl4fqbk
lenovo-legion-m220-wireless-rgb-gaming-mouse-b0fzdmglxv
zebronics-juke-bar-9700-pro-525w-5-1ch-dolby-atmos-soundbar-accfv6kznxhnegae
asics-hyper-speed-6-mens-running-shoes-b0g2x4h8lz
crompton-25w-5-metre-pink-led-strip-light-pack-of-10-b0b6fgcz2m
giva-925-sterling-silver-zircon-leaf-adjustable-ring-13123870
giva-925-sterling-silver-zircon-queen-of-venus-ring-25953740
womens-cotton-camisole-slip-b0hm3r3t91
tcl-32-inch-smartchoice-full-hd-smart-qled-google-tv-v5c-b0dzhnqjqw
tcl-43-inch-smartchoice-4k-qled-google-tv-t6d-b0gvk5q87c
vlcc-gold-facial-kit-60g-b006lxbtmi
garnier-bright-complete-vitamin-c-serum-night-cream-combo-b0cjxm62hg
iphone-16-128-gb-5g-mobile-phone-with-camera-control-a18-chip-and-a-big-boost-in-b0dgj7
handmade-soap-combo-kit-10-pack-of-4-haldi-chandan-neem-aloevera-khus-mint-soap-gift-pack-for-glowing-skin--4-x-125g-4-x-125-g
tower-vortx-4-5l-digital-air-fryer-1600w-10-preset-menus-cook-samosa-tikka-fries-mnvdfn
parachute-advansed-anti-dandruff-shampoo-with-coconut-milk-po-tech-up-to-100-dan-b0gqv427tj
apply-coupon-whisper-bindazzz-nights-period-panties-for-women-and-girls-pack-of-6-pants-rs291-amazon
ant-esports-superflow-v2-120-auto-rgb-case-fan-b0dzx4b39d
aadhik-gas-saver-stand-set-of-2-windproof-burner-jali-b0cybw6x6p
wipro-northwest-venia-16a-one-way-switch-white-pack-of-20-b0bnnhbb2r
lifelong-llic100-1800w-induction-cooktop-ictgzstfnv6gbj7p
mivi-fort-sonic-200-soundbar-acche36mncjjag2a
zebronics-zeb-juke-bar-2500-soundbar-accg25uuaxhzkf9n
portronics-clamp-m2-car-phone-holder-b0b6hm36z8
solimo-75-blackout-leaf-print-curtain-b0c65j47s8
vebeto-kids-piano-keyboard-with-mic-b0chgdg9dj
blog/soundbar-hdmi-arc-vs-earc-vs-optical-vs-bluetooth-india
```

## CEO audit (about 07:16 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.40s, `/offers` 0.11s, `/blog` 0.66s, `/sitemap.xml` 0.06s, `/feed.xml` 0.12s, `/api/deals` 0.12s, all 200 | OK |
| LIVE / EXPIRED / PENDING_REVIEW / null price / null image | 17,332 / 473 / 0 / 0 / 0 | OK |
| Newest deal | #17955 (261 min old) | OK. Overnight lull |
| Posts | 517 total, 0 coverless, 0 SEO-less. Last 7 days (IST): 2, 2, 0, 2, 2, 2, 2. 11-30 = 2 | OK. 11-26 = 0 is old and already flagged |
| Unpushed commits | 0 before this report | OK |
| Still open | #2012 broken Flipkart URL (un-pinned, noindex). Deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). IFS redirector dead | Carried |
