import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import { getDeal, getDeals, getTopDealSlugs, getPostIndex } from "@/lib/api";
import { dealGuides } from "@/lib/blog";
import DealGrid from "@/components/DealGrid";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import CopyCode from "@/components/CopyCode";
import ForumThread from "@/components/ForumThread";
import { SITE_NAME, absUrl, formatINR, discountOf, dealSeoTitle, dealFaq, dealProductName, dealSummary, dealIndexable, dealPriceCheck, RICH_SNIPPETS } from "@/lib/site";

// Always SSR fresh: ISR + broken on-demand revalidation was serving stale deal
// pages (old prices, removed UI) for far longer than the revalidate window.
// Each view is 2 bounded API calls, so force-dynamic stays fast.
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ dealSlug: string }> };

const STORE_LOGOS: Record<string, string> = {
  amazon: "/stores/amazon.svg",
  flipkart: "/stores/flipkart.svg",
};

function relativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const diff = Date.now() - then;
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const mins = Math.round(diff / 60000);
  if (Math.abs(mins) < 60) return rtf.format(-mins, "minute");
  const hours = Math.round(mins / 60);
  if (Math.abs(hours) < 24) return rtf.format(-hours, "hour");
  const days = Math.round(hours / 24);
  if (Math.abs(days) < 30) return rtf.format(-days, "day");
  const months = Math.round(days / 30);
  if (Math.abs(months) < 12) return rtf.format(-months, "month");
  return rtf.format(-Math.round(months / 12), "year");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { dealSlug } = await params;
  const deal = await getDeal(dealSlug);
  if (!deal) return { title: "Deal not found" };

  const discount = discountOf(deal);
  const priceBit = deal.price != null ? ` @ ${formatINR(deal.price)}` : "";
  // Cut at a word boundary — a hard slice(0,160) was ending descriptions
  // mid-word ("...or a col"), which AI snippet generation skips over.
  // Short/missing copy (53-67c, or the full 200c+ marketplace title) is padded
  // with the clean name + price tail, then capped — keeps every deal in 110-160c.
  const tail = `${dealProductName(deal)}${priceBit}${discount != null ? ` — ${discount}% off` : ""} at ${deal.store.name}. Grab this ${deal.dealType.toLowerCase()} on ${SITE_NAME}.`;
  const raw = (deal.description || "").split("\n")[0].trim();
  const joined = raw.length >= 110 ? raw : raw ? `${raw.replace(/[.\s]+$/, "")}. ${tail}` : tail;
  // Description-less deals with a short name still landed ~100c (159 live rows) — pad with the verify line.
  const full = joined.length < 110 ? `${joined} Price checked on the live store page before listing.` : joined;
  // A cut that lands on a sentence end keeps its full stop and gets no "…" (671 live rows read "Foot.…").
  const cut = full.slice(0, 160).replace(/\s+\S*$/, "").replace(/[\s,;:–—-]+$/, "");
  const description = full.length <= 160 ? full : /[.!?]$/.test(cut) ? cut : cut + "…";
  const canonical = absUrl(`/${deal.slug}`);
  const seoTitle = dealSeoTitle(deal);

  // Hybrid-prune index gate — shared via one helper (deals sitemap child deleted 2026-12-24) so the
  // robots rule and the sitemap can never drift apart. See dealIndexable().
  const indexable = dealIndexable(deal, await getTopDealSlugs());

  return {
    // absolute → skip layout's " | RichDeals" suffix; product+price+discount is
    // the ranking signal and the brand tail only ate SERP width (title hit 75c).
    title: { absolute: seoTitle },
    description,
    robots: { index: indexable, follow: true, ...RICH_SNIPPETS },
    alternates: { canonical },
    openGraph: {
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      url: canonical,
      title: `${seoTitle} | ${SITE_NAME}`,
      description,
      images: deal.image ? [{ url: deal.image, alt: deal.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: deal.title,
      description,
      images: deal.image ? [deal.image] : undefined,
    },
  };
}

// Trust signals shown in the buy box — static, honest microcopy (no fake numbers).
const TRUST: { label: string; sub: string; icon: React.ReactNode }[] = [
  {
    label: "Verified deal",
    sub: "Checked for a real, working price",
    icon: <path d="M9 12.5l2 2 4-4.5M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />,
  },
  {
    label: "Store price",
    sub: "Checked against the store's own listing",
    icon: <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" />,
  },
  {
    label: "Secure checkout",
    sub: "You pay on the store, not here",
    icon: <path d="M6 10V7a6 6 0 1112 0v3M5 10h14v10H5z" />,
  },
];

export default async function DealPage({ params }: Props) {
  const { dealSlug } = await params;
  const deal = await getDeal(dealSlug);
  if (!deal) notFound();
  // Renamed slug resolved by the API → 308 to the live URL (GSC 404 fix).
  if (deal.slug !== decodeURIComponent(dealSlug)) permanentRedirect(`/${deal.slug}`);

  const discount = discountOf(deal);
  const expired = deal.status === "EXPIRED";
  const canonical = absUrl(`/${deal.slug}`);

  const [relatedPage, postIdx] = await Promise.all([
    getDeals({ store: deal.store.slug, limit: 12 }),
    getPostIndex(),
  ]);
  const related = relatedPage.items.filter((d) => d.id !== deal.id);
  const guides = dealGuides(deal, postIdx, 4);

  const crumbs = [
    { name: "Home", href: "/" },
    { name: deal.store.name, href: `/stores/${deal.store.slug}` },
    { name: dealProductName(deal), href: `/${deal.slug}` },
  ];

  // Google requires a numeric price on the Offer for Product rich results, AND
  // a Product with no offers/review/aggregateRating is itself invalid ("Either
  // 'offers', 'review' or 'aggregateRating' should be specified" — GSC critical).
  // We never fabricate ratings or reviews, so a price-less deal gets NO Product
  // block at all; BreadcrumbList + FAQPage still carry the page.
  // No price → no Offer (never fall back to MRP: schema would contradict the page).
  const offerPrice = deal.price;
  // Validity runs 14d from the last real price check, never from render time —
  // a stale (or expired) price gets no priceValidUntil rather than a fake future one.
  const check = dealPriceCheck(deal);
  const priceValidUntil =
    expired || check.stale ? undefined : new Date(new Date(check.iso).getTime() + 14 * 86400000).toISOString().slice(0, 10);
  const validFrom = deal.createdAt.slice(0, 10);
  // Google Merchant Listings caps Product 'name' at 150 chars; the raw deal
  // title (with its "at ₹X – Store" tail) overran it on long items. Use the
  // cleaned name, truncated at a WORD boundary well under the limit (~110) so
  // we never sit at the exact cap or cut mid-word. Fixes "Invalid string length".
  const cleanName = dealProductName(deal);
  const productName =
    cleanName.length <= 110
      ? cleanName
      : cleanName.slice(0, 110).replace(/\s+\S*$/, "").replace(/[\s,;:–-]+$/, "");
  // `image` is a REQUIRED Product field — emitting the block without one is a
  // GSC critical error, so imageless deals get no Product schema either.
  const productSchema =
    offerPrice == null || !deal.image
      ? null
      : {
          "@context": "https://schema.org",
          "@type": "Product",
          name: productName,
          image: [deal.image],
          description: deal.description || deal.title,
          // Marketplace id (ASIN / Flipkart pid) — real, stable, recommended by Merchant Listings.
          ...(deal.productId ? { sku: deal.productId } : {}),
          // NOTE: the marketplace (Amazon/Flipkart) is the seller, not the brand —
          // real manufacturer is unknown for aggregated deals, so brand is omitted.
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            eligibleRegion: { "@type": "Country", name: "IN" },
            price: String(offerPrice),
            priceValidUntil,
            validFrom,
            itemCondition: "https://schema.org/NewCondition",
            availability: expired
              ? "https://schema.org/Discontinued"
              : "https://schema.org/InStock",
            // No `seller`: we're an affiliate, not the merchant — naming Amazon as
            // seller on our page reads as a misrepresented offer to merchant listings.
            url: canonical,
          },
        };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absUrl(c.href),
    })),
  };
  // AEO/GEO: FAQPage schema + visible FAQ (below) so AI answers and Google
  // rich results can cite this deal. Built from real deal fields, no fabrication.
  const faqs = dealFaq(deal);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const storeLogo = STORE_LOGOS[deal.store.slug.toLowerCase()];
  const hasStrike = deal.mrp != null && deal.price != null && deal.mrp > deal.price;
  const saveAmount = hasStrike ? deal.mrp! - deal.price! : null;
  const postedIso = deal.priceHistory[0]?.postedAt ?? deal.createdAt;

  const StoreChip = (
    <Link
      href={`/stores/${deal.store.slug}`}
      className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
    >
      {storeLogo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={storeLogo} alt="" className="h-3.5 w-auto object-contain" />
      ) : null}
      {deal.store.name}
    </Link>
  );

  return (
    <article className="pb-24 lg:pb-0">
      {productSchema ? <JsonLd data={productSchema} /> : null}
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <Breadcrumbs items={crumbs} />

      {/* Title band */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {!expired && (
          <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-700 ring-1 ring-green-200">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 12.5l2 2 4-4.5M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
            </svg>
            Verified deal
          </span>
        )}
        {StoreChip}
        {deal.categories
          .filter((c) => c.type !== "SHOPPING_SITE")
          .slice(0, 1)
          .map((c) => (
            <Link
              key={c.id}
              href={`/category/shopping-category/${c.slug}`}
              className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand-dark transition-colors hover:bg-brand/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
            >
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="currentColor" aria-hidden="true">
                <path d="M2 3h5l1.5 2H14v8H2z" />
              </svg>
              {c.name}
            </Link>
          ))}
        {deal.isSuper && !expired && (
          <span className="inline-flex items-center gap-1 rounded-full bg-savings px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-ink">
            ★ Super Deal
          </span>
        )}
        {!deal.isSuper && deal.isHot && !expired && (
          <span className="rounded-full bg-orange-500 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
            Hot
          </span>
        )}
        {expired && (
          <span className="rounded-full bg-gray-700 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
            Expired
          </span>
        )}
      </div>
      <h1 className="mt-2 max-w-4xl font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
        {deal.title}
      </h1>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
        {/* LEFT — sticky product image */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200/80 sm:p-10 lg:sticky lg:top-6">
            {deal.image ? (
              <ProductImage
                src={deal.image}
                alt={deal.title}
                priority
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-contain"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-gray-300">
                No image
              </div>
            )}
            <span className="absolute left-4 top-4 inline-flex items-center rounded-lg bg-white/95 px-2.5 py-1.5 shadow-sm ring-1 ring-black/5 backdrop-blur">
              {storeLogo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={storeLogo} alt={deal.store.name} className="h-4 w-auto object-contain" />
              ) : (
                <span className="text-xs font-semibold text-gray-700">{deal.store.name}</span>
              )}
            </span>
            {discount != null && !expired && (
              <span className="absolute right-0 top-4 inline-flex items-center gap-1 rounded-l-lg bg-brand px-3 py-1.5 text-sm font-extrabold text-white shadow-md">
                <svg viewBox="0 0 12 12" className="h-3.5 w-3.5" aria-hidden="true" fill="currentColor">
                  <path d="M6 9.5 2.5 5.2l1.1-.9L5.3 6.4V2h1.4v4.4l1.7-2.1 1.1.9z" />
                </svg>
                {discount}% OFF
              </span>
            )}
            {expired && (
              <div className="absolute inset-x-0 bottom-0 bg-ink/85 px-4 py-2.5 text-center text-sm font-semibold text-white backdrop-blur-sm">
                This deal has expired — price may no longer be available.
              </div>
            )}
          </div>
        </div>

        {/* RIGHT — buy box */}
        <div className="flex flex-col gap-4">
          {/* Price card with savings header */}
          <div className="overflow-hidden rounded-2xl shadow-sm ring-1 ring-gray-200/80">
            {saveAmount != null && (
              <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-green-600 to-green-500 px-5 py-2.5 text-white">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold">
                  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M8 12.5 3.5 7l1.4-1.4L7 7.7V2h2v5.7l2.1-2.1L12.5 7z" />
                  </svg>
                  Price drop — you save {formatINR(saveAmount)}
                </span>
                {discount != null && (
                  <span className="rounded-full bg-white/25 px-2.5 py-0.5 text-xs font-extrabold tabular-nums">
                    {discount}% OFF
                  </span>
                )}
              </div>
            )}
            <div className="bg-white p-5">
              {deal.price != null ? (
                <div>
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                    {expired ? "Last seen price" : "Deal price"}
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-display text-4xl font-extrabold tabular-nums text-ink">
                      {formatINR(deal.price)}
                    </span>
                    {hasStrike && (
                      <span className="text-lg text-gray-400 line-through tabular-nums">
                        {formatINR(deal.mrp!)}
                      </span>
                    )}
                    {discount != null && !expired && (
                      <span className="rounded-md bg-brand/10 px-2 py-0.5 text-sm font-extrabold tabular-nums text-brand-dark">
                        {discount}% OFF
                      </span>
                    )}
                  </div>
                </div>
              ) : deal.mrp != null ? (
                <span className="font-display text-3xl font-extrabold tabular-nums text-ink">
                  {formatINR(deal.mrp)}
                </span>
              ) : (
                <span className="text-lg font-semibold text-gray-500">See price on {deal.store.name}</span>
              )}
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-gray-500">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-brand" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M8 2v3M8 11v3M2 8h3M11 8h3" strokeLinecap="round" />
                </svg>
                {expired
                  ? `Deal ended — check today's price on ${deal.store.name}`
                  : check.stale
                    ? `Price checked on ${deal.store.name} on ${check.label} — confirm today's price`
                    : `Price checked on ${deal.store.name} on ${check.label} — grab it before it changes`}
              </p>

              {/* Coupon */}
              {deal.couponCode ? (
                <div className="mt-4">
                  <CopyCode code={deal.couponCode} note={deal.couponNote} />
                </div>
              ) : deal.couponNote ? (
                <p className="mt-4 rounded-xl bg-gray-50 px-3 py-2 text-sm text-gray-600 ring-1 ring-gray-200">
                  {deal.couponNote}
                </p>
              ) : null}

              {/* CTA */}
              <a
                href={deal.outUrl}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="mt-4 inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-6 text-lg font-extrabold text-white shadow-lg shadow-brand/30 transition-all hover:bg-brand-dark active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2"
              >
                {expired ? "View deal" : "Get Deal"} on {deal.store.name}
                <svg viewBox="0 0 16 16" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          {/* Trust rows */}
          <ul className="grid gap-2 rounded-2xl bg-gray-50 p-4 ring-1 ring-gray-200/80">
            {TRUST.map((t) => (
              <li key={t.label} className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-brand shadow-sm ring-1 ring-gray-200">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {t.icon}
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-ink">{t.label}</span>
                  <span className="block text-xs text-gray-500">{t.sub}</span>
                </span>
              </li>
            ))}
          </ul>

          {/* How to grab — compact, fills the column */}
          {deal.howTo.length > 0 && (
            <div className="rounded-2xl bg-white p-5 ring-1 ring-gray-200/80">
              <h2 className="font-display text-base font-bold text-ink">How to grab this deal</h2>
              <ol className="mt-3 space-y-2.5">
                {deal.howTo.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-bold tabular-nums text-brand-dark">
                      {i + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-gray-700">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-1 text-xs text-gray-500">
            {postedIso && (
              <span className="inline-flex items-center gap-1.5">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="8" cy="8" r="6" />
                  <path d="M8 5v3l2 1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {/* absolute dateTime too: date extractors (htmldate et al.) can't
                    read "6 minutes ago", and were guessing 2022 off an image URL */}
                Updated{" "}
                <time dateTime={new Date(postedIso).toISOString()}>
                  {relativeTime(postedIso)}
                </time>
              </span>
            )}
            {deal.categories.map((c) => (
              <Link
                key={c.id}
                href={`/category/${c.type === "SHOPPING_SITE" ? "shopping-site" : "shopping-category"}/${c.slug}`}
                className="rounded-full bg-gray-100 px-2.5 py-0.5 font-medium text-gray-600 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Description — always rendered: dealSummary() is built from real deal
          fields, so even a description-less deal gets a citable passage. */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold text-ink">About this deal</h2>
        {deal.description && (
          <p className="mt-3 max-w-2xl whitespace-pre-line text-[15px] leading-relaxed text-gray-700">
            {deal.description}
          </p>
        )}
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-gray-700">
          {dealSummary(deal)}
        </p>
      </section>

      {/* FAQ — visible copy matching the FAQPage schema (AEO/GEO).
          Native <details> accordion: content stays in the DOM when collapsed. */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold text-ink">Frequently asked questions</h2>
        <div className="mt-4 max-w-2xl divide-y divide-gray-100 overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200/80">
          {faqs.map((f, i) => (
            <details key={i} open={i === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-semibold text-ink [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/50">
                <span>{f.q}</span>
                <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <p className="px-5 pb-4 text-[15px] leading-relaxed text-gray-700">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Buying guides — routes the crawl Google spends on deal pages into the blog,
          and gives readers the comparison context a bare price can't. */}
      {guides.length > 0 && (
        <section className="mt-12" aria-labelledby="guides-heading">
          <h2 id="guides-heading" className="font-display text-xl font-bold text-ink">Buying guides</h2>
          <ul className="mt-4 grid max-w-3xl gap-3 sm:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/blog/${g.slug}`}
                  className="block h-full rounded-2xl bg-white p-4 ring-1 ring-gray-200/80 transition hover:ring-brand/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
                >
                  <span className="font-semibold text-ink">{g.title}</span>
                  {g.excerpt && <span className="mt-1 line-clamp-2 block text-sm text-gray-600">{g.excerpt}</span>}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/guides" className="mt-3 inline-block text-sm font-semibold text-brand hover:underline">All buying guides →</Link>
        </section>
      )}

      {/* Forum thread — votes, comments, still-working reports live on the deal itself */}
      <ForumThread slug={deal.slug} />

      {/* Price history — GEO: an answer-first, extractable summary built only from
          real PriceHistory rows (desc by postedAt), shown even with a single check.
          The dated list below it only appears once there is more than one point. */}
      {deal.priceHistory.length > 0 && (() => {
        const ph = deal.priceHistory;
        const day = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
        const low = ph.reduce((a, b) => (b.price < a.price ? b : a));
        const high = ph.reduce((a, b) => (b.price > a.price ? b : a));
        const first = ph[ph.length - 1];
        const latest = ph[0];
        return (
        <section className="mt-12" aria-labelledby="price-history">
          <h2 id="price-history" className="font-display text-xl font-bold text-ink">Price history</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-gray-700">
            {ph.length === 1
              ? <>We first tracked this deal at <strong>{formatINR(latest.price)}</strong> on {day(latest.postedAt)}. That is the only price check so far; a new row is added each time the price is re-verified on the {deal.store.name} page.</>
              : <>We have checked this price <strong>{ph.length} times</strong> since {day(first.postedAt)}. Lowest tracked: <strong>{formatINR(low.price)}</strong> ({day(low.postedAt)}). Highest tracked: {formatINR(high.price)} ({day(high.postedAt)}). Latest check: <strong>{formatINR(latest.price)}</strong> on {day(latest.postedAt)}{latest.price === low.price ? ", which matches the lowest price we have tracked" : ""}.</>}
          </p>
          {ph.length > 1 && (
          <ol className="mt-4 max-w-md">
            {deal.priceHistory.map((p, i) => (
              <li key={i} className="flex items-center gap-3 border-b border-gray-100 py-2.5 last:border-0">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${i === 0 ? "bg-brand" : "bg-gray-300"}`} aria-hidden="true" />
                <span className="text-sm text-gray-500">
                  {new Date(p.postedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </span>
                <span className="ml-auto text-sm font-bold tabular-nums text-ink">{formatINR(p.price)}</span>
              </li>
            ))}
          </ol>
          )}
        </section>
        );
      })()}

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-4 font-display text-xl font-bold text-ink">
            More deals from {deal.store.name}
          </h2>
          <DealGrid deals={related} />
        </section>
      )}

      {/* Sticky mobile buy bar — keeps the one primary CTA always reachable.
          Same /out redirect + rel as the main CTA; hidden on lg where the buy box is in view. */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 shadow-[0_-4px_20px_rgba(0,0,0,0.10)] backdrop-blur lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5">
          <div className="min-w-0">
            {deal.price != null ? (
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-xl font-extrabold tabular-nums text-ink">
                  {formatINR(deal.price)}
                </span>
                {hasStrike && (
                  <span className="text-sm text-gray-400 line-through tabular-nums">
                    {formatINR(deal.mrp!)}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-sm font-semibold text-gray-600">See price on store</span>
            )}
            {discount != null && !expired && (
              <span className="block text-xs font-bold leading-none text-green-600">
                {discount}% off — you save{saveAmount != null ? ` ${formatINR(saveAmount)}` : ""}
              </span>
            )}
          </div>
          <a
            href={deal.outUrl}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="ml-auto inline-flex min-h-[48px] flex-[1_1_50%] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-brand px-5 text-base font-extrabold text-white shadow-md shadow-brand/25 transition-all hover:bg-brand-dark active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2"
          >
            {expired ? "View deal" : "Get Deal"}
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}
