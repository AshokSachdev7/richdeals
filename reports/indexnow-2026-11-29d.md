# INDEXNOW tick: 2026-11-29d (about 19:16 IST)

**Result:** **HTTP 200, 32 URLs**: 29 slugs plus 3 hubs (`/`, `/offers`, `/sitemap.xml`). Run in slug mode with `node apps/api/scripts/indexnow-ping.mjs <slugs>`. `--paths` was not used.

## Window

The window is the 6h ending at the tick: 2026-11-29T07:46Z to 13:46Z (13:16–19:16 IST). It starts exactly where indexnow 11-29c ended.

| Bucket | Count | How it was selected |
|---|---|---|
| New LIVE deals | 24 | `createdAt` in the window and status LIVE: #17896–17919 (tg-monitor 11-29n–s, desidime 11-29h–j) |
| Repriced LIVE deals | 5 | A `PriceHistory.postedAt` row in the window, the deal is LIVE, and it is not new: #52, 263, 1503, 10592, 13507. `Deal.updatedAt` was not used, because it is the click counter |
| Posts | 0 | No post was created or updated in the window. Today's 2 posts went out earlier and were pinged when they were published |

Every new deal was already pinged in its own ingest batch. This tick is the catch-all re-ping.

## Slugs pinged (29)

```
cello-infuse-water-bottle-set-of-3-800ml-black-b08216frdm
godox-movelink-ii-m1-compact-wireless-microphone-system-b0by4vbjd2
rr-signature-jetta-1200mm-designer-high-speed-ceiling-fan-mint-white-b0cp42jsbf
renee-pore-minimizing-sunscreen-spf-70-niacinamide-50ml-pack-of-3-b0d8l6633m
redmi-watch-strap-candy-pink-b0dg5y5kz1
boldfit-car-inflatable-back-seat-bed-pump-2-pillows-black-b0hn5hnjhg
cult-half-finger-workout-gym-gloves-men-women-b0fbs4x5qc
glj-vibex-womens-casual-sneakers-b0gthnwgnd
tokyo-talkies-womens-oversized-crop-top-shirt-b0gtgsqhz2
cortina-380-gsm-microfiber-bath-towel-70x140cm-red-b0ghflwt39
arrow-men-slim-fit-notched-lapel-single-breasted-blazer-26893594
arrow-notched-lapel-single-breasted-slim-fit-blazer-39377750
portronics-toad-one-bluetooth-mouse-2-4ghz-bt-5-3-black-b0bg8lznyl
shienzy-womens-embroidered-straight-kurta-pant-dupatta-set-b0f62kcgrj
mario-brown-masking-tape-20m-6mm-b0gwqr5gcw
dollar-bigboss-mens-solid-cotton-brief-b0csyklnf3
havells-signa-5l-instant-water-heater-geyser-b0fblwptn3
nirlon-induction-base-aluminium-pressure-cooker-set-2-3-5-litre-b0bv2s3tnx
accessorize-london-heart-lock-bow-keyring-bag-charm-41420998
shaya-by-caratlane-gold-plated-pendant-with-chain-39326328
rubans-24k-gold-plated-ruby-kundan-necklace-set-with-jhumkas-31430396
staze-gloss-lock-2-in-1-lipstick-im-dreamy-7g-lskhqydghk66kkus
kids-champ-print-sports-shorts-pack-of-2-b0hlxp7rm5
dl-woman-regular-fit-stand-collar-padded-jacket-pink-b0dkzgqlbp
secret-temptation-te-amo-aqua-perfume-body-spray-for-women-120-ml
bosch-7-kg-5-star-fully-automatic-top-load-washing-machine-powerwave
ponds-bright-beauty-spot-less-face-wash-200g-b08nyd1ggk
bajaj-armour-contempo-15l-5-star-storage-water-heater-b0d49p
philips-hl7759-00-750w-mixer-grinder-4-jars-b0bsv42486
```

## Freshness

- **Sitemap:** the deals child is the top-100 pinned set, so the batch doesn't change it. ISR revalidates every 30 min.
- **llms.txt:** generated on each request from `getDeals()`/`getPosts()`.

## CEO audit (about 19:16 IST)

| Check | Value | Status |
|---|---|---|
| Prod | `/` 0.21s, `/offers` 0.09s, `/blog` 0.56s, `/sitemap.xml` 0.05s, `/feed.xml` 0.09s, `/api/deals` 0.09s, all 200 | OK |
| LIVE / PENDING_REVIEW / null price / null image | 17,300 / 0 / 0 / 0 | OK |
| Newest deal / broadcast cursor | #17919 (31 min old) / 17919 | OK, caught up |
| Posts on 11-29 (IST) | 2 / 515 total / coverless 0 / SEO-less 0 | OK, rule met |
| Crons | 9/9 match the roster (checked in sitemon 11-29t) | OK |
| Unpushed commits | 0 before this report | OK |
| Still open | Re-pin 10 GSC slots. #2012 has a broken Flipkart affiliate URL. The deploy script builds web before restarting rd-api. Only about 6 of 13 Telegram groups are active. Prod has no REVALIDATE_SECRET (credentials, so the owner decides). The IFS redirector is dead (0/3 at 11-29j, 4th tick in a row) | Carried |
