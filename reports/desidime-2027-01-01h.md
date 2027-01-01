# DesiDime ingest, 1 Jan 2027 (h), 14:32 IST

**6 new deals live, 5 rejected, 1 not verified.** Covers ticks g and h.

31 cards discovered, 12 resolved to a product or page, 2 already in the DB, 10 fresh (4 of them the same as tick g). Amazon prices and stock were read from Amazon's mobile product page over HTTP, not in the logged-in browser tab.

## Published
| # | Deal | Store | Price | MRP |
|---|---|---|---|---|
| #20941 | Episkey Premium Velvet Eye Sleep Mask for Men and Women | Amazon | 119 | 299 |
| #20942 | First Kick Unisex Baby Flannel Hooded Jumpsuit, 0-3 Months | Amazon | 469 | 1499 |
| #20943 | NOVITA 360 Degree Spin Mop Bucket Set with Big Wheels | Amazon | 607 | 2699 |
| #20944 | Corsair Harpoon PRO RGB Wired Gaming Mouse, 12000 DPI | Amazon | 1199 | 3100 |
| #20945 | Ant Esports NC230 Gaming Laptop Cooler, 6 Fans | Amazon | 699 | 2099 |
| #20946 | Samsung Original 65W Tri Port Super Fast Charger | Amazon | 993 | 4499 |

## Rejected
- B0F8NJN6DM Milton Steel Vigor 900: live price ₹346, card said ₹188.
- B0H6K69DWQ garbage bags: no price and no Add to Cart.
- B0F9THDWDP: food supplement.
- PFDFSEMZZJMDXQE6: Flipkart Minutes pet food, location-locked.
- SNRHY8FFR5MTJUPF: sunscreen, cosmetic.

## Not verified
- SHTHZ7QBGPNCJF9Z LAWMAN shirt (card ₹310): Flipkart needs a browser read, not published.

## Checks
- Live page verified 6/6.
- IndexNow HTTP 200 (9 URLs), Bing HTTP 200 (6 URLs).
- CEO audit (14:53 IST, shared with sitemon 01n): home, /offers, /blog, /sitemap.xml, /feed.xml, /llms.txt and /api/deals all returned 200 (slowest 0.72 s). Live 19,973, expired 823, pending 0, null price 0, null image 0. Posts today 3, none without cover or SEO fields. Broadcast cursor 20946 = DB max. C: 41 GB free. Unpushed commits 0. Crons 11 of 11 at the last listing, about 11:12 IST; not re-run.
