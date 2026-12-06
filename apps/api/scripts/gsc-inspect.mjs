// GSC URL Inspection for a sample of URLs: index verdict + coverage state per URL.
// Usage: node scripts/gsc-inspect.mjs <url...>   (needs apps/api/gsc-key.json, same SA as gsc-pull.mjs)
import fs from 'node:fs';
import crypto from 'node:crypto';
const key = JSON.parse(fs.readFileSync(process.env.GSC_KEY || 'C:/Users/djhac/Downloads/richautomate-seo-b6fd3a72295e.json')); // same default as gsc-pull.mjs
const SITE = process.env.GSC_SITE || 'sc-domain:richdeals.in';
const b64 = (o) => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');
async function token() {
  const now = Math.floor(Date.now() / 1000);
  const head = b64({ alg: 'RS256', typ: 'JWT' });
  const claim = b64({ iss: key.client_email, scope: 'https://www.googleapis.com/auth/webmasters.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 });
  const sig = crypto.createSign('RSA-SHA256').update(`${head}.${claim}`).sign(key.private_key, 'base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${head}.${claim}.${sig}` }) });
  return (await r.json()).access_token;
}
const t = await token();
const tally = {};
for (const url of process.argv.slice(2)) {
  const r = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', { method: 'POST', headers: { authorization: `Bearer ${t}`, 'content-type': 'application/json' }, body: JSON.stringify({ inspectionUrl: url, siteUrl: SITE }) });
  const j = await r.json();
  const s = j.inspectionResult?.indexStatusResult || {};
  const state = s.coverageState || j.error?.message || '?';
  tally[state] = (tally[state] || 0) + 1;
  console.log([s.verdict || '-', state, s.lastCrawlTime?.slice(0, 10) || 'never', s.googleCanonical && s.googleCanonical !== url ? 'gcanon=' + s.googleCanonical : '', url.replace('https://richdeals.in', '')].join(' | '));
}
console.log('TALLY', JSON.stringify(tally));
