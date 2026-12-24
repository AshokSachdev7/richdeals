import { getPosts } from "@/lib/api";
import POST_REDIRECTS from "../../../post-redirects.json";
import { absUrl, SITE_NAME } from "@/lib/site";
import { NOINDEX_POSTS } from "@/lib/blog";

// Always render live so a deploy-time API blip never caches an empty file.
export const dynamic = "force-dynamic";

// llms-full.txt — every live guide with its description. Owner 2026-12-24:
// guides only; deal/store/category data removed (read as affiliate junk).
export async function GET() {
  const posts = await getPosts();
  const guideLines = posts.items
    .filter((p) => !(p.slug in POST_REDIRECTS) && !NOINDEX_POSTS.has(p.slug))
    .map((p) => `- [${p.title}](${absUrl(`/blog/${p.slug}`)})${p.seoDesc ? `: ${p.seoDesc}` : ""}`)
    .join("\n");

  const body = `# ${SITE_NAME} — All Guides

> Original India-focused buying guides, product comparisons and how-to articles (prices in INR). Written in-house, never copied. ${SITE_NAME} earns affiliate commission at no extra cost to the reader.

Generated: ${new Date().toISOString()}

## Buying Guides

${guideLines}

## More
- Homepage: ${absUrl("/")}
- All guides: ${absUrl("/guides")}
- Sitemap: ${absUrl("/sitemap.xml")}
- Concise index: ${absUrl("/llms.txt")}
`;

  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
