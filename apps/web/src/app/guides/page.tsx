import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/api";
import { guideTopic } from "@/lib/guideTopics";
import { NOINDEX_POSTS } from "@/lib/blog";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { absUrl, breadcrumbSchema, RICH_SNIPPETS, SITE_NAME } from "@/lib/site";
import POST_REDIRECTS from "../../../post-redirects.json";

// Keep all guide links in server HTML, even when a visitor jumps to one topic.
export const revalidate = 1800;

const TITLE = "All Buying Guides & Product Comparisons";
const DESC = "Every RichDeals buying guide and product comparison for Indian shoppers, in one list: appliances, gadgets, home, kitchen, beauty and more.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: absUrl("/guides") },
  openGraph: { siteName: SITE_NAME, locale: "en_IN", title: TITLE, description: DESC, url: absUrl("/guides"), type: "website", images: [{ url: absUrl("/og.png"), width: 1200, height: 630 }] },
  robots: { index: true, follow: true, ...RICH_SNIPPETS },
};

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Buying guides", href: "/guides" },
];

export default async function GuidesPage() {
  const posts = (await getPosts()).items.filter((p) => !(p.slug in POST_REDIRECTS) && !NOINDEX_POSTS.has(p.slug));
  const groups = new Map<string, { label: string; items: typeof posts }>();
  for (const post of posts) {
    const { id, label } = guideTopic(post.slug);
    const group = groups.get(id) ?? { label, items: [] as typeof posts };
    group.items.push(post);
    groups.set(id, group);
  }
  const sections = [...groups].sort(([a], [b]) => a === "more" ? 1 : b === "more" ? -1 : a.localeCompare(b));
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "All buying guides",
          url: absUrl("/guides"),
        }}
      />
      <Breadcrumbs items={crumbs} />
      <h1 className="font-display text-2xl font-bold text-ink">All buying guides ({posts.length})</h1>
      <p className="mt-2 text-sm text-gray-600">
        Choose a topic to compare products and check offers. The newest guides appear first in each section.
      </p>
      <nav aria-label="Guide topics" className="mt-5 flex flex-wrap gap-2">
        {sections.map(([id, group]) => (
          <a key={id} href={`#${id}`} className="rounded-full border bg-white px-4 py-2 text-sm font-semibold text-brand hover:underline">
            {group.label} ({group.items.length})
          </a>
        ))}
      </nav>
      {sections.map(([id, group]) => (
      <section key={id} id={id} className="mt-10 scroll-mt-28 border-t pt-5">
      <h2 className="font-display text-xl font-bold text-ink">{group.label}</h2>
      <ul className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
        {group.items.map((p) => (
          <li key={p.slug}>
            <Link prefetch={false} href={`/blog/${p.slug}`} className="text-brand hover:underline">
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
      </section>
      ))}
    </main>
  );
}
