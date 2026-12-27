import Link from "next/link";
import type { Metadata } from "next";
import type { DealFeed } from "@deals/shared";
import { getDeals, getLatestPosts, getTopDealLinks } from "@/lib/api";
import Hero from "@/components/Hero";
import CategoryStrip from "@/components/CategoryStrip";
import EarnBanner from "@/components/EarnBanner";
import LoadMoreDeals from "@/components/LoadMoreDeals";
import JsonLd from "@/components/JsonLd";
import { BEST_TOPICS } from "@/lib/best";
import { absUrl, dealItemListSchema, dealProductName } from "@/lib/site";
import POST_REDIRECTS from "../../post-redirects.json";

// Always SSR fresh: the landing feed must show the newest deals on every load.
// (ISR + on-demand revalidation was serving stale deals for up to 5 min.)
// Only 1 API call (limit 30), so per-request render stays fast.
export const dynamic = "force-dynamic";

// Latest deals lead — freshest drops are what a visitor sees first.
const TABS: { key: DealFeed; label: string }[] = [
  { key: "latest", label: "Latest" },
  { key: "super", label: "Super Deals" },
  { key: "hot", label: "Hot" },
];

const HEADINGS: Record<DealFeed, { title: string; sub: string }> = {
  super: { title: "Super Deals — Today's Biggest Loot", sub: "Handpicked big discounts, new ones added all day." },
  hot: { title: "Hot Deals", sub: "Trending right now across Amazon, Flipkart & more." },
  latest: { title: "Latest Deals", sub: "Freshly added drops, newest first." },
};

const VALUE_PROPS: { title: string; body: string; icon: React.ReactNode }[] = [
  {
    title: "Verified, not spammed",
    body: "We check the price and the product link before a deal goes live, and mark it expired when we find it has ended.",
    icon: <path d="M9 12.5l2 2 4-4.5M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />,
  },
  {
    title: "Prices from the store page",
    body: "Each price is the one we saw on the store page when we listed the deal. Prices move, so confirm it before you pay.",
    icon: <path d="M4 15l4-4 3 3 5-6M3 20h18" />,
  },
  {
    title: "New deals through the day",
    body: "New deals are added through the day and the newest ones come first.",
    icon: <path d="M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" />,
  },
  {
    title: "Best of every store",
    body: "Amazon, Flipkart and 100+ Indian stores in one feed, one product per deal.",
    icon: <path d="M4 7h16l-1 5H5zM5 12v8h14v-8M9 20v-4h6v4" />,
  },
];

function isFeed(v: string | undefined): v is DealFeed {
  return v === "latest" || v === "hot" || v === "super";
}

type Props = { searchParams: Promise<{ feed?: string; cursor?: string }> };

// Feed/paged variants are crawl paths to older deals, not index targets —
// only the bare "/" should compete for the homepage query.
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { feed, cursor } = await searchParams;
  // Bare "/" also targets the earn-money queries the rewards banner answers.
  if (!cursor && !feed)
    return {
      description:
        "Verified deals from Amazon, Flipkart & 100+ Indian stores, plus earn free money online: ₹1 per deal, daily check-in & refer-and-earn, paid in gift cards.",
    };
  return { robots: { index: false, follow: true }, alternates: { canonical: absUrl("/") } };
}

export default async function HomePage({ searchParams }: Props) {
  const { feed, cursor } = await searchParams;
  const active: DealFeed = isFeed(feed) ? feed : "latest";
  const [{ items, nextCursor }, posts, topDeals] = await Promise.all([
    getDeals({
      feed: active,
      cursor: cursor ? Number(cursor) : undefined,
      limit: 30,
    }),
    getLatestPosts(20),
    getTopDealLinks(),
  ]);
  // Crawl paths into indexable pages: the feed above is mostly fresh (noindex)
  // deals, so without these the homepage passed equity to almost nothing indexed.
  const guides = posts.items.filter((p) => !(p.slug in POST_REDIRECTS)).slice(0, 12);
  const popular = topDeals.slice(0, 24);
  const heading = HEADINGS[active];

  const itemListSchema = dealItemListSchema(items, heading.title);

  return (
    <div className="space-y-2">
      <JsonLd data={itemListSchema} />

      {/* Product-first: the deals hero leads, the earn/rewards pitch moves below
          the first deal feed so a visitor sees real discounts before the upsell. */}
      <Hero />

      <CategoryStrip />

      {/* Answer-first block: a self-contained, quotable definition for AI answer engines (GEO). */}
      <section aria-labelledby="what-heading" className="mt-6 rounded-2xl bg-white p-5 ring-1 ring-gray-200">
        <h2 id="what-heading" className="font-display text-lg font-bold text-ink">What is RichDeals?</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
          RichDeals is a free Indian deals and coupons site. Every deal is checked against the live store price
          before it is published, and expired deals are marked rather than removed. It covers Amazon, Flipkart,
          Myntra and 100+ other Indian stores, updated through the day, and links go straight to the product page.
        </p>
      </section>

      <p className="mt-3 text-sm text-gray-500">
        Chasing free stuff? Read our guide to{" "}
        <Link
          href="/blog/how-to-get-free-samples-freebies-india"
          className="font-semibold text-brand hover:underline"
        >
          free samples in India
        </Link>
        .
      </p>

      <section aria-labelledby="deals-heading" className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="deals-heading" className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {heading.title}
            </h2>
            <p className="mt-1 text-sm text-gray-500">{heading.sub}</p>
          </div>

          {/* Feed tabs */}
          <div className="inline-flex rounded-full bg-gray-100 p-1" role="tablist" aria-label="Deal feeds">
            {TABS.map((t) => {
              const on = t.key === active;
              return (
                <Link
                  key={t.key}
                  href={t.key === "latest" ? "/" : `/?feed=${t.key}`}
                  role="tab"
                  aria-selected={on}
                  className={`cursor-pointer rounded-full px-4 py-2 text-sm font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 ${
                    on
                      ? "bg-brand text-white shadow"
                      : "text-gray-600 hover:text-brand"
                  }`}
                >
                  {t.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mt-6">
          <LoadMoreDeals
            key={`${active}-${cursor ?? ""}`}
            initialItems={items}
            initialCursor={nextCursor}
            feed={active}
          />
        </div>
      </section>

      {/* Member rewards — mid-page conversion slot, after deals prove the value */}
      <div className="mt-12">
        <EarnBanner />
      </div>

      {guides.length > 0 && (
        <section aria-labelledby="guides-heading" className="mt-12 rounded-2xl bg-white p-5 ring-1 ring-gray-200">
          <h2 id="guides-heading" className="font-display text-lg font-bold text-ink">Latest buying guides</h2>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {guides.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="text-brand hover:underline">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/guides" className="mt-3 inline-block text-sm font-semibold text-brand hover:underline">
            All guides →
          </Link>
        </section>
      )}

      {popular.length > 0 && (
        <section aria-labelledby="popular-heading" className="mt-6 rounded-2xl bg-white p-5 ring-1 ring-gray-200">
          <h2 id="popular-heading" className="font-display text-lg font-bold text-ink">Popular deals</h2>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {popular.map((d) => (
              <li key={d.slug}>
                <Link href={`/${d.slug}`} className="text-brand hover:underline">
                  {dealProductName(d)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* /best/* hubs sat 2 clicks deep and GSC had them all "Discovered - currently not
          indexed" (2026-11-27); a direct homepage link gives Google a reason to crawl them. */}
      <section aria-labelledby="best-heading" className="mt-6 rounded-2xl bg-white p-5 ring-1 ring-gray-200">
        <h2 id="best-heading" className="font-display text-lg font-bold text-ink">Deals by product</h2>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          {BEST_TOPICS.map((t) => (
            <li key={t.slug}>
              <Link href={`/best/${t.slug}`} className="text-brand hover:underline">
                {t.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Why RichDeals */}
      <section aria-labelledby="why-heading" className="mt-16 rounded-3xl bg-ink px-5 py-12 text-white sm:px-10">
        <h2 id="why-heading" className="text-center font-display text-2xl font-bold sm:text-3xl">
          Why shop with RichDeals
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-white/70">
          A deals feed built for people who hate wasting money — and time.
        </p>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPS.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl bg-white/5 p-6 ring-1 ring-inset ring-white/10 transition-colors duration-200 hover:bg-white/10"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-savings/20 text-savings">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {v.icon}
                </svg>
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">{v.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">{v.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
