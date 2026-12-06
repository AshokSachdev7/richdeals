import { absUrl } from "@/lib/site";

// Sitemap INDEX. robots.txt points here.
// Owner directive 2026-12-07: submit BLOG ONLY. GSC showed most blog posts "URL is unknown to
// Google" while crawl went to thin deal/hub pages. The pages/deals children still exist at their
// URLs (already-indexed pages stay indexed); they are just no longer advertised in the index.
export const revalidate = 1800;

const CHILDREN = ["/sitemaps/blog/sitemap.xml"];

export function GET() {
  const lastmod = new Date().toISOString();
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${CHILDREN.map((p) => `<sitemap><loc>${absUrl(p)}</loc><lastmod>${lastmod}</lastmod></sitemap>`).join("\n")}
</sitemapindex>
`;
  return new Response(body, { headers: { "content-type": "application/xml; charset=utf-8" } });
}
