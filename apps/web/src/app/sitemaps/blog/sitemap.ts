import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/api";
import { absUrl } from "@/lib/site";
import { NOINDEX_POSTS } from "@/lib/blog";
import POST_REDIRECTS from "../../../../post-redirects.json";

// Child of the /sitemap.xml index: blog posts.
export const revalidate = 1800;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  // Slugs folded into a keeper by next.config redirects() answer 308 — never
  // submit a URL we redirect away from.
  const live = posts.items.filter((p) => !(p.slug in POST_REDIRECTS) && !NOINDEX_POSTS.has(p.slug));
  const newest = live[0] ? new Date(live[0].updatedAt || live[0].publishedAt) : new Date();
  // Hubs first: since 2026-12-07 this is the ONLY child in the index, so it carries the crawl entry points.
  return [
    { url: absUrl("/guides"), lastModified: newest, changeFrequency: "daily", priority: 0.9 },
    { url: absUrl("/blog"), lastModified: newest, changeFrequency: "daily", priority: 0.8 },
    ...live.map((p) => ({
      url: absUrl(`/blog/${p.slug}`),
      lastModified: new Date(p.updatedAt || p.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
  ];
}
