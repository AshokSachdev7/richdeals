# Telegram deal monitor 2026-12-26a (17:15 IST)

**10 new deals live, 7 live deals repriced, IndexNow HTTP 200 (20 URLs).**

## Coverage: weak
Playwright MCP is down (CONNECT_TIMEOUT), so this run used the `t.me/s/` public preview.
Only **1 of 13 groups** (coolztricks) had fresh posts there. The other groups were not effectively scanned.

Scan: 68 posts in 36h, 47 candidates, 34 with an Amazon ASIN, 8 already in the DB.

## New (ids 19402-19411, all return 200 on prod)
| Deal | Price |
|---|---|
| Pigeon Healthifry 3.3L air fryer | ₹2,619 |
| Cetaphil Baby cleansing bar 3x100g | ₹380 |
| ATTRO 2-layer kids lunch box | ₹143 |
| Wooden piggy bank | ₹99 |
| Halonix 800W quartz heater | ₹1,075 |
| Wall toothbrush holder | ₹99 |
| Toiletry bag (30% coupon noted) | ₹349 |
| boAt PB445 20000mAh power bank (5% coupon noted) | ₹2,399 |
| Adhesive wall hooks, 10 pack | ₹61 |
| Kids thermal set of 3 (5% coupon noted) | ₹625 |

## Repriced from the live PDP (PriceHistory row written)
| id | Old | New |
|---|---|---|
| 836 | ₹1,034 | ₹863 |
| 1409 | ₹109 | ₹129 |
| 9789 | ₹572 | ₹461 |
| 3540 | ₹1,836 | ₹2,022 |
| 8584 | ₹178 | ₹281 |
| 12229 | ₹260 | ₹317 |
| 1713 | ₹223 | ₹235 |

977 was already right at ₹96.

## Skipped
- Live price far above the channel price: 8 ASINs.
- Out of stock or no price: 5. No image: 1. Unclear pack or suspicious grocery: 2.
- Category, search and multi-product posts.
- Flipkart TRIGGR Nemesis (₹999) needs a browser. Left out of the seen file so the next Playwright run retries it.

## CEO audit
- LIVE 18,758. Pending 0, null price 0, null image 0, coverless posts 0.
- Blog posts today (IST): 2.
- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/api/deals`, `/llms.txt`: all 200.
- Broadcast is running, 5 deals per 5 minutes. Cursor 19381 of 19411, about 30 minutes of queue.
- Open problem: Playwright, which blocks 12 groups plus Flipkart, Ajio and Nykaa checks.
