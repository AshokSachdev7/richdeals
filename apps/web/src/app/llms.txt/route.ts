import { getPosts } from "@/lib/api";
import { absUrl, SITE_NAME } from "@/lib/site";
import { NOINDEX_POSTS } from "@/lib/blog";
import POST_REDIRECTS from "../../../post-redirects.json";

// Always render live so a deploy-time API blip never caches an empty file.
export const dynamic = "force-dynamic";

// llms.txt — concise map for AI assistants. Owner 2026-12-24: GUIDES ONLY.
// Deal / store / category link dumps read as thin affiliate junk to answer
// engines, so they are not listed here (same reason the sitemap is blog-only).
export async function GET() {
  const posts = await getPosts();
  const guideLines = posts.items
    .filter((p) => !(p.slug in POST_REDIRECTS) && !NOINDEX_POSTS.has(p.slug))
    .slice(0, 40)
    .map((p) => `- [${p.title}](${absUrl(`/blog/${p.slug}`)})${p.excerpt ? `: ${p.excerpt}` : ""}`)
    .join("\n");

  const body = `# ${SITE_NAME}

> Original India-focused shopping guides: product comparisons, "which one to buy" explainers and how-to guides for buying smarter on Amazon, Flipkart, Myntra and other Indian stores. Prices in INR.

Every guide is written in-house (never copied) and links to the products it discusses.

## Key pages
- [Home](${absUrl("/")})
- [All guides](${absUrl("/guides")})
- [Blog](${absUrl("/blog")})
- [How to get free samples & freebies in India](${absUrl("/blog/how-to-get-free-samples-freebies-india")})

## Guides & buying advice
${guideLines}

## More
- Every guide: ${absUrl("/llms-full.txt")}
- Sitemap: ${absUrl("/sitemap.xml")}

## About
${SITE_NAME} earns affiliate commission on purchases made through its links, at no extra cost to the shopper.
`;

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
