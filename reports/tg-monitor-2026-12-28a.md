# Telegram deal monitor, 28 December 2026 (a), about 00:10 IST

3 new deals live (2 Amazon, 1 Flipkart). 3 live deals re-checked: 2 repriced, 1 unchanged.

## New deals (#19922 to #19924)

- ₹279 fressy-disinfectant-floor-cleaner-5l-lavender-b0h558h37b (MRP ₹499, 44% off)
- ₹197 kadio-analog-wall-clock-24-5cm-maroon-b0b51fg388 (MRP ₹799, 75% off)
- ₹7,399 pureit-p25-25-litre-storage-water-geyser-wgyhrf3epphbphwn (Flipkart, MRP ₹12,000, 38% off). The posts claim ₹4,899 after a ₹2,500 coupon. That coupon was not visible on the page, so it is not mentioned. "Buy at ₹6,881" is after bank offers, so it is not used.

## Live deals re-checked

- #15925 Giordano GZ-50143 watch: ₹3,138 to ₹2,619 (69% off). The price in the quartz vs automatic vs solar watch guide was also corrected (it said ₹2,527).
- #6675 Kadio 20 cm white wall clock: ₹176 to ₹195 (76% off).
- #19427 Treo Milton Neuma Mapelle dinner set of 6: ₹382, unchanged.

## Skipped

- Royal Enfield open face helmet B0HHMS2KQN: the page shows ₹2,990 (one variant ₹2,691) with no MRP; the posted ₹1,918 was not found.
- Wonder Nation girls sneakers KSAFHQZYD7DNVMDZ: posted ₹63, the page shows ₹749 and ₹1,299 in different places.
- Dabur Fem handwash 1.5 L B0D314FYDY: rejected in an earlier tick, posted again.
- Not single products: Skechers clothing range (2 posts), women's clothing brand lists (2 posts).

## Verification

- Bulk push created 3 of 3. All 3 new pages, both repriced pages and the edited guide verified live.
- Amazon control item B08CF3B7N1 read ₹171, as expected.
- IndexNow HTTP 200 for 8 URLs (5 deals, 3 hubs) and for the guide. Bing HTTP 200 for 6 URLs.

## Coverage

12 of 13 groups read, 15 new messages. Deal Dibba is not in the Telegram sidebar.

## CEO audit

- `/`, `/offers`, `/blog`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, `/api/deals`: all 200.
- 19,144 live deals, 630 expired; 0 live with a null price or image, 0 pending review.
- Posts today (IST): 0, as the day has just started. The next content tick is due at 00:39.
- Broadcast cursor 19921 against newest deal 19924: only this batch is queued.
- Crons 11 of 11 present. No unpushed commits before this report. C: has 41 GB free.
- Due today: pinned deals #2901, #2564 and #4171 need a stock re-check, and expire if still unavailable.
