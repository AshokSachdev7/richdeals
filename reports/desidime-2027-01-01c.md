# DesiDime ingest, 1 Jan 2027 (c), 04:29 IST tick

**Result: source blocked, 0 deals published.** This was not a quiet sweep. desidime.com answered our requests with a Cloudflare challenge instead of the listing.

## What happened

| Time (IST) | `/new` | Homepage | Cards |
|---|---|---|---|
| 04:31 | no listing | no listing | 0 |
| 04:35 (retry, 20 s pause) | no listing | no listing | 0 |

A direct check of the response showed HTTP 403, 5,132 bytes, "Just a moment... Enable JavaScript and cookies to continue" (Cloudflare managed challenge).

No attempt was made to get around the challenge. Our rule is to back off on 403, so the sweep stopped after one retry. The next scheduled tick tries once more.

## Impact

- No candidates, so no price checks, pushes or IndexNow pings.
- The line in `CLAUDE.md` saying Cloudflare serves this site to curl with a 200 was out of date at 04:35.
- If the block persists, DesiDime stops being a source. indiafreestuff.in and the Telegram groups are separate and unaffected by this block.

## CEO audit (04:35)

| Check | Value |
|---|---|
| Live deals | 19,906 |
| Expired | 818 |
| Pending review | 0 |
| Null price / null image | 0 / 0 |
| Deals added 1 Jan | 6 |
| Posts 1 Jan | 1 |
| Coverless / SEO-less posts | 0 / 0 |
| Broadcast cursor (04:17) | 20868, DB max 20874 |
