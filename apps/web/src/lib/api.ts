import type {
  DealDTO,
  StoreDTO,
  CategoryDTO,
  Paginated,
  DealFeed,
  DealType,
} from "@deals/shared";

// Server-side only. The web app talks to the NestJS API over HTTP — never a DB.
const API = process.env.API_INTERNAL_URL || "http://localhost:4000";

const emptyPage = <T>(): Paginated<T> => ({ items: [], nextCursor: null, total: 0 });

// Single resilient GET: on ANY failure (unreachable API, non-2xx, bad JSON)
// return the safe fallback so pages render instead of crashing the build.
async function apiGet<T>(path: string, fallback: T, revalidate: number = 300): Promise<T> {
  try {
    // 8s AbortSignal so a stalled upstream aborts → catch → fallback, instead of
    // hanging until Cloudflare's ~100s 504 (root cause of intermittent feed.xml 504s).
    const res = await fetch(`${API}${path}`, {
      next: { revalidate },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    // ponytail: swallow everything — resilience is the whole point here.
    return fallback;
  }
}

export interface DealQuery {
  feed?: DealFeed;
  type?: DealType;
  maxPrice?: number; // rupees, inclusive (powers /freebies)
  coupon?: boolean; // only deals with a coupon note (powers /coupons)
  store?: string; // store slug
  categoryType?: "shopping-category" | "shopping-site";
  category?: string; // category slug
  q?: string; // free-text search (powers the header search box / SearchAction)
  sort?: string; // newest (default) | discount | price-asc | price-desc
  cursor?: number;
  limit?: number;
}

function qs(params: Record<string, string | number | undefined>): string {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") sp.set(k, String(v));
  }
  const s = sp.toString();
  return s ? `?${s}` : "";
}

export function getDeals(params: DealQuery = {}): Promise<Paginated<DealDTO>> {
  return apiGet(
    `/deals${qs({
      feed: params.feed,
      type: params.type,
      maxPrice: params.maxPrice,
      coupon: params.coupon ? 1 : undefined,
      store: params.store,
      categoryType: params.categoryType,
      category: params.category,
      q: params.q,
      sort: params.sort,
      cursor: params.cursor,
      limit: params.limit,
    })}`,
    emptyPage<DealDTO>(),
  );
}

// Slugs of the top-100 deals allowed into Google's index (see dealIndexable).
export async function getTopDealSlugs(): Promise<Set<string>> {
  return new Set(await apiGet<string[]>(`/deals/top-indexable`, [], 1800));
}

// Top-100 indexable deals as {slug,title}, for the homepage's popular-deals links.
export function getTopDealLinks(): Promise<{ slug: string; title: string }[]> {
  return apiGet<{ slug: string; title: string }[]>(`/deals/top-indexable?titles=1`, [], 1800);
}

// The top-100 indexable set with full rows, for the deal sitemap and
// llms-full.txt. 100 slug lookups beat paging all ~13k deals (~220 calls).
// ponytail: batches of 20 keep the managed PG (~22 slots) unqueued.
export async function getTopDeals(): Promise<{ top: Set<string>; deals: DealDTO[] }> {
  const top = await getTopDealSlugs();
  const slugs = [...top];
  const deals: DealDTO[] = [];
  for (let i = 0; i < slugs.length; i += 20) {
    const batch = await Promise.all(
      slugs.slice(i, i + 20).map((s) => apiGet<DealDTO | null>(`/deals/${encodeURIComponent(s)}`, null, 1800)),
    );
    for (const d of batch) if (d) deals.push(d);
  }
  return { top, deals };
}

export function getDeal(slug: string): Promise<DealDTO | null> {
  // revalidate 0: the deal page is force-dynamic, but a cached read served the
  // pre-sync Offer price once after a direct prisma price sync (schema-audit 11-16).
  return apiGet<DealDTO | null>(`/deals/${encodeURIComponent(slug)}`, null, 0);
}

export function getStores(): Promise<StoreDTO[]> {
  return apiGet<StoreDTO[]>(`/stores`, []);
}

export async function getStore(slug: string): Promise<StoreDTO | null> {
  // API returns { store, deals }; unwrap the store so slug/name are correct.
  const res = await apiGet<{ store: StoreDTO } | null>(`/stores/${encodeURIComponent(slug)}`, null);
  return res?.store ?? null;
}

export async function getCategory(
  type: "shopping-category" | "shopping-site",
  slug: string,
): Promise<CategoryDTO | null> {
  // API returns { category, deals }; unwrap so slug/name are correct.
  const res = await apiGet<{ category: CategoryDTO } | null>(
    `/categories/${type}/${encodeURIComponent(slug)}`,
    null,
  );
  return res?.category ?? null;
}

export function getCategories(): Promise<CategoryDTO[]> {
  return apiGet<CategoryDTO[]>(`/categories`, []);
}

// ---- Blog ----------------------------------------------------------------
// No PostDTO in @deals/shared yet; keep a minimal local shape. Posts may be
// empty from the API for now — pages render a graceful empty state.
export interface PostDTO {
  slug: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  coverImage: string | null;
  seoTitle?: string | null;
  seoDesc?: string | null;
  author: string | null;
  publishedAt: string;
  updatedAt?: string;
}

export function getPosts(): Promise<Paginated<PostDTO>> {
  // Listings only need metadata. The full archive exceeds Next's 2 MB cache
  // limit. Article pages load their own Markdown separately via getPost.
  return apiGet(`/posts?lite=1`, emptyPage<PostDTO>());
}

// Body-less index of every post (~150KB vs 3.7MB) for per-request link pickers.
// ponytail: module-level memo, 10 min — deal pages are force-dynamic so fetch cache can't hold it.
let postIndex: { at: number; items: PostDTO[] } | null = null;
export async function getPostIndex(): Promise<PostDTO[]> {
  if (postIndex && Date.now() - postIndex.at < 600_000) return postIndex.items;
  const r = await apiGet(`/posts?lite=1`, emptyPage<PostDTO>(), 0);
  if (r.items.length) postIndex = { at: Date.now(), items: r.items };
  return r.items;
}

// Small slice for the homepage's guide links — the full list is ~3.7MB.
export function getLatestPosts(n: number): Promise<Paginated<PostDTO>> {
  return apiGet(`/posts?limit=${n}`, emptyPage<PostDTO>());
}

export function getPost(slug: string): Promise<PostDTO | null> {
  return apiGet<PostDTO | null>(`/posts/${encodeURIComponent(slug)}`, null);
}
