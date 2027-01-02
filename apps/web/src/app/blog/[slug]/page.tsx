import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import OfferCalculator from "@/components/OfferCalculator";
import { guideTopic } from "@/lib/guideTopics";
import { marked } from "marked";
import { getPost, getPosts } from "@/lib/api";
import Breadcrumbs from "@/components/Breadcrumbs";
import BlogCard from "@/components/BlogCard";
import JsonLd from "@/components/JsonLd";
import LazyImage from "@/components/LazyImage";
import { SITE_NAME, absUrl } from "@/lib/site";
import { readTime, postCategory, postCover, relatedPosts, postNeighbours, NOINDEX_POSTS } from "@/lib/blog";

// force-dynamic: ISR/on-demand revalidation is structurally broken on this app
// (web /api/revalidate shadowed by the /api→NestJS ingress), so revalidate=300
// left blog pages stale for far longer — e.g. Article JSON-LD missing the cover
// image after covers were generated. Each render is one cached API call.
export const dynamic = "force-dynamic";

const PROSE =
  "prose prose-lg mt-8 max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-ink prose-h2:mt-10 prose-h2:border-l-4 prose-h2:border-brand prose-h2:pl-3 prose-h2:text-2xl prose-a:font-semibold prose-a:text-brand prose-a:no-underline hover:prose-a:underline prose-strong:text-ink prose-table:text-sm prose-th:bg-gray-50 prose-img:rounded-xl";

type Props = { params: Promise<{ slug: string }> };

// Writers reach for six different spellings of the same H2. Matching only
// "## FAQ" silently dropped FAQPage schema AND the accordion on the ~32
// published posts that spell it "Frequently asked questions" / "Quick answers".
const FAQ_H2 = /^##\s+(?:quick\s+)?(?:faqs?|frequently[- ]asked[- ]questions|common questions|quick answers)\s*$/im;

// Pull Q/A pairs from the FAQ section (### question → answer) for FAQPage
// schema + a styled accordion — big AEO/rich-result win.
// The FAQ ends at the next H2, or at a `---` rule with no question after it
// (closing paragraph or CTA), so that text never lands in the last answer.
function faqEnd(md: string, i: number): number {
  const h2 = md.slice(i + 2).search(/^##(?!#)/m);
  const end = h2 < 0 ? md.length : i + 2 + h2;
  const rule = md.slice(i, end).search(/^---+[ \t]*\r?$(?![\s\S]*^(?:###|\*\*[^*\n]+\?\*\*))/m);
  return rule < 0 ? end : i + rule;
}

function extractFaq(md: string): { q: string; a: string; md: string }[] {
  const i = md.search(FAQ_H2);
  if (i < 0) return [];
  // ~119 posts write questions as a bold line (`**Q?**`, answer after) instead
  // of `### Q` — normalise to headings so they get FAQPage + the accordion too.
  const sect = md.slice(i, faqEnd(md, i)).replace(/^\*\*([^*\n]+\?)\*\*[ \t]*/gm, "### $1\n");
  const parts = sect.split(/^###\s+/m).slice(1);
  const out: { q: string; a: string; md: string }[] = [];
  for (const p of parts) {
    const nl = p.indexOf("\n");
    if (nl < 0) continue;
    const q = p.slice(0, nl).replace(/\\([*#_[\]])/g, "$1").trim();
    // Schema text is plain — strip **bold** and [text](url) like extractHowTo().
    const raw = p.slice(nl + 1).trim();
    const a = raw.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\\([*#_[\]])/g, "$1").trim();
    if (q && a) out.push({ q, a, md: raw });
  }
  return out;
}

// AEO: answer engines quote procedures and ranked lists far more readily than
// prose. Both extractors read the REAL visible markdown — no invented steps,
// no schema for anything that is not on the page.
function extractHowTo(md: string): { name: string; steps: { name: string; text: string }[] } | null {
  const m = md.match(/^##\s+(how (?:to|do i)[^\n]*)$/im);
  if (!m) return null;
  const body = md.slice(m.index! + m[0].length).split(/^##\s+/m)[0];
  const steps: { name: string; text: string }[] = [];
  for (const line of body.split(/\r?\n/)) {
    const li = line.match(/^\s*\d+[.)]\s+(.+)$/);
    if (!li) continue;
    const text = li[1].replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\\([*#_[\]])/g, "$1").trim();
    if (text.length < 6) continue;
    steps.push({ name: (text.split(/[.:—–]/)[0].trim() || text).slice(0, 90), text });
  }
  return steps.length >= 2 ? { name: m[1].trim(), steps } : null;
}

function extractItemList(md: string, title: string): string[] {
  if (!/^\s*(?:\d+\s+)?best\b/i.test(title) && !/\btop\s+\d+\b/i.test(title)) return [];
  const head = md.split(FAQ_H2)[0];
  const items = [...head.matchAll(/^###\s+(.+)$/gm)]
    .map((x) => x[1].replace(/\*\*/g, "").replace(/^\d+[.)]\s*/, "").trim())
    .filter((x) => x.length > 2 && !/^(faq|why|how|what|verdict|bottom line|who should)\b/i.test(x));
  return items.length >= 3 ? items.slice(0, 20) : [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Article not found" };
  const metaTitle = post.seoTitle || post.title;
  const description = post.seoDesc || post.excerpt || `${post.title} — ${SITE_NAME} blog.`;
  const canonical = absUrl(`/blog/${post.slug}`);
  return {
    // ponytail: past 48 chars the " | RichDeals" suffix pushes <title> over 60 and SERPs
    // truncate it mid-word; drop the suffix there, the brand is still in og:site_name.
    title: metaTitle.length > 48 ? { absolute: metaTitle } : metaTitle,
    description,
    alternates: { canonical },
    ...(NOINDEX_POSTS.has(post.slug) ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      locale: "en_IN",
      siteName: SITE_NAME,
      type: "article",
      url: canonical,
      title: `${metaTitle} | ${SITE_NAME}`,
      description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
    twitter: { card: "summary_large_image", title: metaTitle, description },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [post, all] = await Promise.all([getPost(slug), getPosts()]);
  if (!post) notFound();

  const canonical = absUrl(`/blog/${post.slug}`);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: post.title, href: `/blog/${post.slug}` },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt || undefined,
    image: post.coverImage ? [post.coverImage] : undefined,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    // url resolves the byline to a real entity — an unresolvable author name is
    // an E-E-A-T dead end for both Google and answer engines.
    author: { "@type": "Organization", name: post.author || SITE_NAME, url: absUrl("/about") },
    publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: absUrl("/logo.png") } },
    mainEntityOfPage: canonical,
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absUrl(c.href) })),
  };

  const content = post.content || "";
  const faq = extractFaq(content);
  const faqSchema = faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;

  const howTo = extractHowTo(content);
  const howToSchema = howTo
    ? {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: howTo.name,
        image: post.coverImage || undefined,
        step: howTo.steps.map((st, i) => ({ "@type": "HowToStep", position: i + 1, name: st.name, text: st.text })),
      }
    : null;

  const listItems = extractItemList(content, post.title);
  const itemListSchema = listItems.length
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: post.title,
        numberOfItems: listItems.length,
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        itemListElement: listItems.map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }
    : null;

  // Render prose from everything BEFORE the FAQ section; FAQ shown as accordions.
  const faqAt = content.search(FAQ_H2);
  const bodyMd = faq.length ? content.slice(0, faqAt) : content;
  // Sections after the FAQ ("Bottom line", "Sources") render below the accordion.
  const tailMd = faq.length ? content.slice(faqEnd(content, faqAt)) : "";
  // ponytail: template already renders post.title as the page <h1>. Strip a leading
  // markdown H1 (77/208 posts lead with `# Title`) so the body doesn't emit a second one.
  const html = marked.parse(bodyMd.replace(/^\s*#\s+.*(?:\r?\n)+/, ""), { async: false }) as string;

  const date = new Date(post.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const cover = postCover(post);
  const topic = guideTopic(post.slug);
  const related = relatedPosts(post, all.items, 6);
  const { newer, older } = postNeighbours(post, all.items);

  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      {howToSchema && <JsonLd data={howToSchema} />}
      {itemListSchema && <JsonLd data={itemListSchema} />}
      <Breadcrumbs items={crumbs} />

      {/* Header */}
      <span className="inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand">
        {postCategory(post)}
      </span>
      <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
        {post.title}
      </h1>
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
        <span className="inline-flex items-center gap-2 font-semibold text-ink">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-black text-white">R</span>
          {post.author || SITE_NAME}
        </span>
        <span aria-hidden="true">·</span>
        <time dateTime={post.publishedAt}>{date}</time>
        <span aria-hidden="true">·</span>
        <span>{readTime(post.content)} min read</span>
      </div>

      {/* Hero */}
      {cover.type === "image" ? (
        <LazyImage priority src={cover.src} alt={post.title} className="mt-6 aspect-[16/9] w-full rounded-2xl" />
      ) : (
        <div className={`mt-6 flex aspect-[21/9] w-full items-center justify-center rounded-2xl bg-gradient-to-br ${cover.gradient}`} aria-hidden="true">
          <span className="font-display text-7xl font-black text-white/90">%</span>
        </div>
      )}

      {["flipkart-offers-today-india-2026", "flipkart-offers-today-live-deals-2026",
        "how-to-spot-fake-discounts-amazon-flipkart-india-2026", "amazon-vs-flipkart-which-is-cheaper-india-2026",
        "bank-offers-online-shopping-india-2026", "how-to-use-bank-offers-online-shopping-india"].includes(post.slug) && <OfferCalculator />}
      {/* Body */}
      <div
        className={PROSE}
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {/* FAQ accordion */}
      {faq.length > 0 && (
        <section className="mt-12" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-display text-2xl font-bold text-ink">Frequently asked questions</h2>
          <div className="mt-4 divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white">
            {faq.map((f, i) => (
              <details key={i} className="group px-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-ink marker:content-none">
                  {f.q}
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-gray-400 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <div
                  className="prose max-w-none pb-4 text-[15px] leading-relaxed text-gray-600 prose-p:my-2 prose-a:font-semibold prose-a:text-brand prose-a:no-underline hover:prose-a:underline"
                  dangerouslySetInnerHTML={{ __html: marked.parse(f.md, { async: false }) as string }}
                />
              </details>
            ))}
          </div>
        </section>
      )}

      {tailMd && (
        <div className={PROSE} dangerouslySetInnerHTML={{ __html: marked.parse(tailMd, { async: false }) as string }} />
      )}

      {/* CTA */}
      <div className="mt-12 rounded-2xl bg-gradient-to-br from-brand to-brand-dark p-8 text-center text-white">
        <p className="font-display text-xl font-bold">Ready to save?</p>
        <p className="mt-1 text-sm text-white/85">Browse today&apos;s handpicked deals — prices checked when listed, new ones added through the day.</p>
        <Link href="/" className="mt-4 inline-flex rounded-lg bg-white px-6 py-2.5 text-sm font-bold text-brand shadow-sm transition hover:bg-gray-50">
          See Live Deals
        </Link>
      </div>

      <Link href={`/guides#${topic.id}`} className="mt-8 inline-block font-semibold text-brand hover:underline">
        Browse {topic.label.toLowerCase()}
      </Link>
      {/* Related */}
      {related.length > 0 && (
        <section className="mt-14" aria-labelledby="related-heading">
          <h2 id="related-heading" className="mb-5 font-display text-2xl font-bold text-ink">Keep reading</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} heading="h3" />
            ))}
          </div>
        </section>
      )}

      {/* Older / newer chain: every guide gets >=2 inbound links */}
      {(older || newer) && (
        <nav className="mt-10 grid gap-4 border-t border-gray-200 pt-6 sm:grid-cols-2" aria-label="More guides">
          {older && (
            <Link href={`/blog/${older.slug}`} className="rounded-xl border border-gray-200 p-4 transition hover:border-brand">
              <span className="text-xs font-bold uppercase tracking-wide text-gray-500">Previous guide</span>
              <span className="mt-1 block font-semibold text-ink">{older.title}</span>
            </Link>
          )}
          {newer && (
            <Link href={`/blog/${newer.slug}`} className="rounded-xl border border-gray-200 p-4 text-right transition hover:border-brand sm:col-start-2">
              <span className="text-xs font-bold uppercase tracking-wide text-gray-500">Next guide</span>
              <span className="mt-1 block font-semibold text-ink">{newer.title}</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
