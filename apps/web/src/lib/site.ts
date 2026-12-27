import type { DealDTO } from "@deals/shared";

// Central site constants + tiny pure helpers reused across pages/components.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
// Lets Google show large image previews (Discover, image-rich results) and full
// snippets (AI Overviews quote longer passages). Spread into every robots object
// that can be indexable — a page-level robots replaces the layout's wholesale.
export const RICH_SNIPPETS = { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } as const;

export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "RichDeals";
export const SITE_TAGLINE = "Best Deals, Coupons & Freebies in India";

export function absUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function formatINR(n: number): string {
  return `₹${n.toLocaleString("en-IN")}`;
}

// JSON-LD helpers for listing pages (ItemList + BreadcrumbList).
export function itemListSchema(paths: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: paths.map((path, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absUrl(path),
    })),
  };
}

// ItemList of deal URLs for listing pages. Deliberately NO nested Product/Offer:
// Google's product guidelines bar product markup on multi-product listing pages
// (claude-seo audit 2026-10-28). Each deal page carries its own Product schema.
export function dealItemListSchema(
  deals: (Pick<DealDTO, "title" | "slug" | "price" | "image" | "status" | "createdAt"> & {
    store: { name: string };
  })[],
  name: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: deals.length,
    itemListElement: deals.map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absUrl(`/${d.slug}`),
      name: dealProductName(d),
    })),
  };
}

export function breadcrumbSchema(crumbs: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absUrl(c.href),
    })),
  };
}

// Keep leading segments until the name is ≥15 chars, so a short prefix
// ("Myntra | …", "Amazon Brand - …", "Mattress | …") isn't mistaken for the
// whole product name.
function headSegments(s: string, sep: RegExp, join: string): string {
  const parts = s.split(sep);
  let out = parts[0].trim();
  for (let i = 1; i < parts.length && out.length < 15; i++) out = `${out}${join}${parts[i].trim()}`;
  return out;
}

// Strip our appended " at ₹X – Store" tail and the pipe/dash marketing tail.
function cleanDealName(title: string): string {
  const s = title.replace(/\s+(?:at|@)\s*₹?[\d,]+.*$/i, ""); // + any trailing "(N% Off)"
  return headSegments(headSegments(s, /\|/, " "), /\s[–-]\s/, " - ")
    .replace(/[,\s]+$/, "")
    .trim();
}

// Build an SEO-friendly <title> from a deal: clean product name + price +
// discount. Strips our appended " at ₹X – Store", the messy pipe/dash marketing
// tail, and caps length so Google doesn't truncate. Runs at render, so it
// applies to every deal — existing and newly ingested — with no DB change.
export function dealSeoTitle(
  deal: Pick<DealDTO, "title" | "price" | "discountPct" | "mrp"> & { store: { name: string } },
): string {
  let name = cleanDealName(deal.title);
  const disc = discountOf(deal);
  const price = deal.price != null ? ` @ ${formatINR(deal.price)}` : "";
  const off = disc != null ? ` (${disc}% Off)` : "";
  // budget the name against the price+off suffix so the whole <title> stays ≤60
  const cap = Math.min(48, 60 - price.length - off.length);
  if (name.length > cap) {
    name = name.slice(0, cap).replace(/\s+\S*$/, "").trim();
    // a cut mid-clause leaves a stub ("Toy for Kids, 24" ← "24 Slides"); end on the last comma clause instead
    const c = name.lastIndexOf(",");
    if (c >= 24) name = name.slice(0, c);
  }
  // truncation can cut inside a "(…)" — drop a dangling unbalanced open paren + its trailing ","
  if (name.lastIndexOf("(") > name.lastIndexOf(")")) {
    name = name.slice(0, name.lastIndexOf("(")).replace(/[,\s]+$/, "").trim();
  }
  // the cut above can land on a separator ("Dog Biscuits Mix Flavour," + " @ ₹287") — strip it last
  // …or on a dangling connector ("Analog Watch for" + " @ ₹2,947") — drop those too
  name = name.replace(/(?:[\s,\-–—:;/&+]+|\s+(?:[fF]or|[wW]ith|[aA]nd|or|of|in|to|by|on|the))+$/, "").trim();
  return `${name}${price}${off}`;
}

// Prefer the API-provided discount; fall back to computing from MRP/price.
export function discountOf(deal: Pick<DealDTO, "discountPct" | "mrp" | "price">): number | null {
  if (deal.discountPct != null) return deal.discountPct;
  if (deal.mrp && deal.price && deal.mrp > deal.price) {
    return Math.round((1 - deal.price / deal.mrp) * 100);
  }
  return null;
}

// SINGLE SOURCE OF TRUTH for "should Google index this deal page?". Used by
// both app/[dealSlug]/page.tsx (robots.index) (the deals sitemap child was deleted 2026-12-24; which URLs
// ship) — they MUST agree, so they call this, never re-inline the rule.
//
// Hybrid prune (owner directive 2026-09-09, chasing AdSense approval without
// killing deal SEO): index only genuinely useful, fresh deals; noindex the
// low-value / thin / stale long tail. Those pages stay LIVE (never 404) and
// keep working in the affiliate flow — they just drop out of Google's index so
// ~9k near-identical merchant-style pages stop reading as scaled thin content.
// Gate (applied in DealsService.topIndexable, which builds `top`): price +
// image + not expired, AND >=20% off or a >=200-char writeup, AND created
// within 120 days. GSC-proven pins skip the last two.
export function dealIndexable(
  deal: Pick<DealDTO, "slug" | "status" | "price" | "image" | "description" | "discountPct" | "mrp" | "createdAt">,
  // Owner directive 2026-10-16: only the top 100 deals (by clicks, from
  // /deals/top-indexable) stay indexed; blogs/hubs carry the rest. The rest
  // stay live + followed, just noindex and out of the sitemap.
  // ponytail: API blip → empty set → nothing indexable for <=30 min; safer
  // than flooding 12k thin pages back into the index.
  top: Set<string>,
): boolean {
  // The quality/age gate lives in DealsService.topIndexable() only. Re-checking
  // it here noindexed the GSC-proven pins (which skip it by design) the day
  // they turned 120 days old (2026-11-18: 10 of 59 pins, incl. #1016).
  if (!top.has(deal.slug)) return false;
  return deal.status !== "EXPIRED" && deal.price != null && !!deal.image;
}

// Clean marketplace product name — strips the " at ₹X – Store" tail + pipe junk.
export function dealProductName(
  deal: Pick<DealDTO, "title">,
): string {
  return cleanDealName(deal.title) || deal.title;
}

// Rough product-category detection from the title, so the FAQ can ask the
// questions buyers actually search for that category (warranty/EMI for
// electronics, authenticity for fashion, fit for pet gear, etc.). Order
// matters — the first regex that matches wins, so put specific before broad.
type DealKind =
  | "electronics"
  | "fashion"
  | "beauty"
  | "grocery"
  | "lighting"
  | "kitchen"
  | "home"
  | "toys"
  | "baby"
  | "tools"
  | "sports"
  | "pet"
  | "stationery"
  | "general";

function dealKind(title: string): DealKind {
  const t = title.toLowerCase();
  if (/\b(phone|mobile|5g|smartphone|laptop|tablet|tv|television|earbud|headphone|speaker|smartwatch|watch|camera|monitor|router|printer|console|power ?bank|trimmer|mixer|washing|refriger|microwave|air ?fryer|induction|purifier|geyser|ac\b|gamepad|game-?pad|keyboard|mouse|neckband|processor|\bcpu\b|\bssd\b|motherboard|graphics card|\bram\b|hard disk)/.test(t))
    return "electronics";
  if (/\b(shirt|t-?shirt|jeans|trouser|kurta|saree|dress|shoe|sneaker|sandal|slipper|footwear|jacket|hoodie|backpack|innerwear|brief|lingerie|apparel|clothing|track ?pant|suitcase|trolley|luggage)\b/.test(t))
    return "fashion";
  if (/\b(lipstick|kajal|mascara|foundation|sunscreen|perfume|deodorant|fragrance|serum|moisturi|shampoo|conditioner|lotion|cream|soap|facewash|face ?wash|body ?wash|hand ?wash|wax|makeup|cosmetic|nail|eyeliner|blush|primer)\b/.test(t))
    return "beauty";
  if (/\b(seeds|oil|atta|rice|dal|masala|namkeen|chocolate|coffee|tea|snack|papad|ghee|honey|protein|supplement|biscuit|noodle|flour|spice)\b/.test(t))
    return "grocery";
  if (/\b(bulb|downlight|led light|led bulb|tube ?light|lamp|light|luminaire|panel light|street light|batten)\b/.test(t))
    return "lighting";
  if (/\b(container|dustbin|cookware|kadai|pan|skillet|dinner ?set|opalware|crockery|bottle|lunch ?box|storage|jar|tiffin|casserole|pressure cooker|tawa|utensil|straw)\b/.test(t))
    return "kitchen";
  if (/\b(curtain|bedsheet|bed ?sheet|mattress|pillow|cushion|blanket|towel|door mat|doormat|carpet|rug|chair|table|shelf|rack|organizer|draft stopper|home)\b/.test(t))
    return "home";
  if (/\b(toy|toyz|unicorn|pencil case|puzzle|board game|chess|building block|lego|doll|figurine|kids)\b/.test(t))
    return "toys";
  if (/\b(baby|infant|diaper|mosquito net|stroller|pram|bassinet|feeding bottle|nursery)\b/.test(t))
    return "baby";
  if (/\b(hammer|drill|screwdriver|wrench|tool kit|toolkit|plier|spanner|hardware|measuring tape)\b/.test(t))
    return "tools";
  if (/\b(treadmill|racket|racquet|dumbbell|yoga|cycle|bicycle|skipping|swim|pool|float|kick scooter|fitness|gym|sport|sweatband)\b/.test(t))
    return "sports";
  if (/\b(dog|cat|puppy|kitten|pet|harness|kennel|aquarium)\b/.test(t))
    return "pet";
  if (/\b(pen|ball ?pen|gel pen|diary|notebook|stapler|marker|highlighter|stationery|refill ink|ink cartridge)\b/.test(t))
    return "stationery";
  return "general";
}

// GEO: a self-contained factual paragraph an answer engine can lift whole.
// Ingested descriptions are ~35 words — below the range that actually gets
// cited — so this adds the concrete numbers (price, MRP, saving, store,
// category) in plain prose. Every clause comes from a real field; clauses
// with no data are dropped rather than filled in.
export function dealSummary(
  deal: Pick<DealDTO, "title" | "price" | "mrp" | "discountPct" | "couponNote" | "dealType" | "status"> & {
    store: { name: string };
    categories: { name: string }[];
  },
): string {
  const name = dealProductName(deal);
  const store = deal.store.name;
  const disc = discountOf(deal);
  const cat = deal.categories.find((c) => c.name)?.name;
  const parts: string[] = [];

  if (deal.price != null) {
    const saving = deal.mrp != null && deal.mrp > deal.price ? deal.mrp - deal.price : null;
    parts.push(
      `${name} is listed at ${formatINR(deal.price)} on ${store}` +
        (deal.mrp != null && deal.mrp > deal.price
          ? `, down from a maximum retail price of ${formatINR(deal.mrp)}` +
            (saving ? ` — a saving of ${formatINR(saving)}${disc != null ? ` (${disc}% off)` : ""}` : "")
          : "") +
        ".",
    );
  } else {
    parts.push(`${name} is currently listed on ${store}; tap Get Deal to see the live price.`);
  }

  parts.push(
    `${SITE_NAME} tracks this ${deal.dealType.toLowerCase()} directly from the ${store} listing, so the figure above is the marketplace price rather than a quoted or estimated one.`,
  );

  if (deal.couponNote) parts.push(deal.couponNote.trim().replace(/\.?$/, "."));

  if (cat) {
    parts.push(
      `It sits in our ${cat} section, alongside other ${cat.toLowerCase()} offers, each price-checked when listed.`,
    );
  }

  parts.push(
    deal.status === "EXPIRED"
      ? `This offer has since ended — the page stays up for price reference, and the ${store} link still points at the same product.`
      : `Stock and pricing on ${store} move quickly, so check the final amount on the ${store} checkout page before paying; the deal ends whenever the seller withdraws it.`,
  );

  return parts.join(" ");
}

// When the price was last confirmed against the store (newest PriceHistory row,
// else creation). Past 14 days we stop calling it "live" — schema and copy both.
export function dealPriceCheck(deal: Pick<DealDTO, "createdAt" | "priceHistory">): { iso: string; label: string; stale: boolean } {
  const iso = deal.priceHistory?.[0]?.postedAt ?? deal.createdAt;
  const label = new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
  return { iso, label, stale: Date.now() - new Date(iso).getTime() > 14 * 86400000 };
}

// AEO/GEO: build a small, genuinely-useful FAQ from a deal's real fields so
// deal pages carry FAQPage schema (rich results + AI-answer citations) with
// visible matching copy. Questions vary by product category + discount so no
// two deal pages share the same FAQ. No fabricated facts.
export function dealFaq(
  deal: Pick<DealDTO, "title" | "price" | "mrp" | "discountPct" | "couponNote" | "status" | "createdAt" | "priceHistory"> & {
    store: { name: string };
  },
): { q: string; a: string }[] {
  const name = dealProductName(deal);
  const check = dealPriceCheck(deal);
  const store = deal.store.name;
  const expired = deal.status === "EXPIRED";
  const disc = discountOf(deal);
  const price = deal.price != null ? formatINR(deal.price) : null;
  const kind = dealKind(deal.title);
  const cheaper =
    deal.mrp != null && deal.price != null && deal.mrp > deal.price
      ? ` (down from ${formatINR(deal.mrp)}${disc != null ? `, ${disc}% off` : ""})`
      : "";

  const faqs: { q: string; a: string }[] = [];

  // Always: live price.
  faqs.push({
    q: `What is the price of ${name}?`,
    a: price
      ? expired
        ? `${name} was last tracked at ${price}${cheaper} on ${store}. That offer has ended, so the current price on the ${store} listing will be higher — the figure is kept here for price reference.`
        : `${name} is available for ${price}${cheaper} through the ${SITE_NAME} ${store} link. Prices change quickly during sales, so confirm the live price before you order.`
      : `Tap Get Deal to see the current live price of ${name} on ${store}. The link opens the product page on ${store}.`,
  });

  // Category-specific question(s) — the ones buyers actually search for that
  // product type. Every answer is generic marketplace guidance grounded in the
  // real store/name; none invents a spec the listing might not have.
  if (kind === "electronics") {
    faqs.push({
      q: `Does ${name} come with a warranty?`,
      a: `Warranty cover comes from the seller, not from ${SITE_NAME} — the ${store} listing for ${name} states the manufacturer warranty period, if one applies. Check it on the product page and keep the digital invoice for any service or replacement claim.`,
    });
    faqs.push({
      q: `Is No-Cost EMI available on ${name}?`,
      a: `Whether No-Cost EMI applies to ${name} depends on the seller, your card and the order value. The exact EMI and bank options are shown on the ${store} checkout page before you pay.`,
    });
  } else if (kind === "fashion") {
    faqs.push({
      q: `Is ${name} genuine and as shown?`,
      a: `This deal links to ${name} on ${store}, so you get the seller's original listing with size chart, images and buyer reviews. Check the size guide and reviews before ordering, and use ${store}'s easy returns if the fit is off.`,
    });
  } else if (kind === "beauty") {
    faqs.push({
      q: `Is ${name} 100% genuine and safe to use?`,
      a: `This deal opens ${name} on ${store}'s own listing, where the ingredients, shade or variant options, seller name and buyer reviews are shown. Pick the exact variant you want and check the seller rating and recent reviews before ordering.`,
    });
  } else if (kind === "grocery") {
    faqs.push({
      q: `Is ${name} a genuine product with a good expiry date?`,
      a: `This links to ${name} on ${store}'s marketplace listing, where the pack details, seller rating and reviews are shown. Check the pack size and expiry information on the product page, and prefer listings with recent reviews for freshness.`,
    });
  } else if (kind === "lighting") {
    faqs.push({
      q: `Will ${name} fit my existing fittings?`,
      a: `${name} is sold on ${store} with its exact base/holder type, wattage and pack size on the listing — check those against your fixture before ordering so it fits straight in.`,
    });
  } else if (kind === "kitchen") {
    faqs.push({
      q: `What do I get in the ${name} pack?`,
      a: `The ${store} listing shows the exact set, capacity and piece count for ${name} — check the product images and the "what's in the box" section on ${store} so you receive the pack shown here.`,
    });
  } else if (kind === "home") {
    faqs.push({
      q: `Is ${name} the size and colour shown?`,
      a: `${name} lists its exact size, colour and set contents on ${store}. Confirm the dimensions and variant on the product page before ordering, and use ${store}'s returns if it isn't as shown.`,
    });
  } else if (kind === "toys") {
    faqs.push({
      q: `Is ${name} good quality and safe for kids?`,
      a: `${name} links to ${store}'s listing where you can see the age recommendation, material and buyer reviews. Check the recommended age and recent reviews before buying to be sure it suits your child.`,
    });
  } else if (kind === "baby") {
    faqs.push({
      q: `Is ${name} safe for my baby?`,
      a: `${name} is sold on ${store} with its age suitability and material details on the listing. Check the recommended age range and buyer reviews on ${store} before ordering, and prefer listings with recent feedback.`,
    });
  } else if (kind === "tools") {
    faqs.push({
      q: `Is ${name} good enough for regular home use?`,
      a: `${name} lists its build, size and included pieces on ${store}, along with buyer reviews from people using it at home. Check the specs and reviews on the product page to confirm it suits your job.`,
    });
  } else if (kind === "sports") {
    faqs.push({
      q: `Is ${name} suitable for home use and beginners?`,
      a: `${name} shows its specifications, size and weight limits on the ${store} listing. Check those details and the buyer reviews on ${store} to be sure it fits your space and fitness level.`,
    });
  } else if (kind === "pet") {
    faqs.push({
      q: `How do I pick the right size of ${name} for my pet?`,
      a: `${name} carries a size chart on its ${store} listing. Measure your pet and match it to the chart on the product page before ordering, and check the reviews for fit feedback.`,
    });
  } else if (kind === "stationery") {
    faqs.push({
      q: `Is ${name} good for daily use or gifting?`,
      a: `${name} is sold on ${store} with its full description, pack size and buyer reviews on the listing — check those on the product page to see if it suits daily use or makes a good gift.`,
    });
  }

  // High-discount deals: address the "is this fake MRP?" search intent.
  if (disc != null && disc >= 50) {
    faqs.push({
      q: `Is this ${disc}% discount on ${name} genuine?`,
      a: `${SITE_NAME} lists the ${store} price we saw at our last check, and real discounts do reach this range during sales. Still, always sanity-check the current price against the usual selling price — a genuine deal beats the recent typical price, not just an inflated MRP.`,
    });
  } else {
    faqs.push({
      q: `Is ${price ? `${price} ` : "this "}the best price for ${name}?`,
      a: `We can only vouch for the price we saw on ${store} at our last check, not that it is the lowest anywhere. Prices fluctuate, so compare the current figure with other stores and apply any coupon before buying.`,
    });
  }

  // Always: availability + how to get it.
  faqs.push({
    q: `Is this ${name} deal still available?`,
    a: expired
      ? `No — this offer has ended. The page stays up so you can see what ${name} sold for, and the ${store} link still opens the same product if you want the current price.`
      : check.stale
        ? `We last confirmed this price on ${store} on ${check.label}. Store prices move often, so tap Get Deal to see today's price before you buy.`
        : `Yes — ${SITE_NAME} confirmed this price on ${store} on ${check.label}. Offers like this can sell out or expire once the promotion ends, so grab it soon if the price works for you.`,
  });
  faqs.push({
    q: expired ? `Where can I still buy ${name}?` : `How do I get this ${store} deal safely?`,
    a: expired
      ? `Tap Get Deal to open ${name} on ${store} at whatever it costs today, or watch ${SITE_NAME} for the next drop on it — we re-post the product when the price falls again.`
      : `Tap Get Deal to open the product on ${store}, add it to your cart and check out — you pay securely on ${store}, never on ${SITE_NAME}.${
          deal.couponNote ? ` ${deal.couponNote}` : ""
        } The discounted price applies on the ${store} checkout page.`,
  });

  return faqs;
}

// ---- Collection (category / store hub) AEO+GEO helpers -------------------
// The hub pages (/category/*, /stores/*) are already crawled but were thin
// deal grids. These build real stats + a FAQ from the LIVE deals on the page
// so each hub carries answer-first GEO copy + FAQPage schema. No fabrication —
// every number comes from the deals passed in.
type CollectionDeal = Pick<DealDTO, "title" | "slug" | "price" | "mrp" | "discountPct"> & {
  store?: { name: string } | null;
};

export interface CollectionStats {
  count: number;
  min: number | null;
  max: number | null;
  avgDisc: number | null;
  maxDisc: number | null;
  topStore: string | null;
  topPicks: (CollectionDeal & { disc: number; price: number })[];
}

export function collectionStats(deals: CollectionDeal[]): CollectionStats {
  const prices = deals.map((d) => d.price).filter((p): p is number => p != null);
  const discs = deals
    .map((d) => discountOf(d))
    .filter((x): x is number => x != null);

  const storeCount = new Map<string, number>();
  for (const d of deals) {
    const s = d.store?.name;
    if (s) storeCount.set(s, (storeCount.get(s) ?? 0) + 1);
  }
  const topStore = [...storeCount.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

  const topPicks = deals
    .map((d) => ({ ...d, disc: discountOf(d), price: d.price }))
    .filter((d): d is CollectionDeal & { disc: number; price: number } => d.disc != null && d.price != null)
    .sort((a, b) => b.disc - a.disc)
    .slice(0, 5);

  return {
    count: deals.length,
    min: prices.length ? Math.min(...prices) : null,
    max: prices.length ? Math.max(...prices) : null,
    avgDisc: discs.length ? Math.round(discs.reduce((a, b) => a + b, 0) / discs.length) : null,
    maxDisc: discs.length ? Math.max(...discs) : null,
    topStore,
    topPicks,
  };
}

// FAQ for a collection hub, grounded entirely in the real stats above.
// variant tunes wording for a store hub vs a category hub.
export function collectionFaq(
  name: string,
  stats: CollectionStats,
  variant: "category" | "store",
): { q: string; a: string }[] {
  const faqs: { q: string; a: string }[] = [];
  const scope = variant === "store" ? `on ${name}` : `in ${name}`;
  const range =
    stats.min != null && stats.max != null
      ? stats.min === stats.max
        ? ` priced around ${formatINR(stats.min)}`
        : ` priced from ${formatINR(stats.min)} to ${formatINR(stats.max)}`
      : "";

  faqs.push({
    q: `How many ${name} deals are live right now?`,
    a: `${SITE_NAME} is tracking ${stats.count} verified ${name} deal${stats.count === 1 ? "" : "s"} ${scope}${range}. Each price was checked when the deal was listed and older ones can drift, so confirm the amount on the store page before you pay.`,
  });

  if (stats.maxDisc != null) {
    const top = stats.topPicks[0];
    faqs.push({
      q: `What is the biggest discount on ${name} deals today?`,
      a: `The highest saving live ${scope} right now is ${stats.maxDisc}% off${
        top ? ` — on ${dealProductName(top)} at ${formatINR(top.price)}` : ""
      }. Discounts move daily, so check the price on the store's checkout page before you buy.`,
    });
  }

  if (variant === "store" && stats.topStore) {
    faqs.push({
      q: `Are these ${name} deals verified?`,
      a: `Yes. Every deal ${scope} links to the product's live listing, and ${SITE_NAME} tracks the marketplace price directly rather than quoting an estimate. Prices and stock can still change between our check and your checkout, so confirm the final amount on ${name} before paying.`,
    });
  } else if (stats.topStore) {
    faqs.push({
      q: `Which stores have the best ${name} deals?`,
      a: `Right now ${stats.topStore} has the most live ${name} deals on ${SITE_NAME}, but the list pulls from every merchant we track — Amazon, Flipkart, Myntra, Ajio, Croma and more — so compare across stores before ordering.`,
    });
  }

  faqs.push({
    q: `How do I save more on ${name} deals?`,
    a: `Stack the deal price with a bank or card offer at checkout and any usable coupon — that combination usually beats the sticker discount. ${SITE_NAME} re-posts each product when its price drops again, so it is worth checking back rather than buying at the first price you see.`,
  });

  return faqs;
}

// Human labels for category URL segments.
export const CATEGORY_TYPE_LABEL: Record<string, string> = {
  "shopping-category": "Category",
  "shopping-site": "Store",
};
