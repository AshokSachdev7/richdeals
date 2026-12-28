import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/api";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { absUrl, breadcrumbSchema, RICH_SNIPPETS, SITE_NAME } from "@/lib/site";
import POST_REDIRECTS from "../../../post-redirects.json";

// Flat archive of every buying guide (owner 2026-12-07). GSC showed most posts "URL is unknown to
// Google" because /blog paginates 30 at a time (~17 pages deep). This puts every guide two clicks
// from the homepage. ponytail: one flat list; split by month/topic only if it grows past ~2,000.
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
  const posts = (await getPosts()).items.filter((p) => !(p.slug in POST_REDIRECTS));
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
        Every guide and comparison we have published, newest first. Each one explains what to look for and links to live deals.
      </p>
      <ul className="mt-6 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="text-brand hover:underline">
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
