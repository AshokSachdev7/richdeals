import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import type { DealDTO, DealFeed, Paginated } from '@deals/shared';
import { PrismaService } from '../prisma/prisma.service';
import { dealInclude, toDealDTO } from './deal.mapper';
import { paginateDeals } from './deal.query';
import { GSC_PROVEN_SLUGS } from './gsc-proven';
import { IngestDealDto, mapStatus, toStoreSlug, titleCase } from './deal-ingest.dto';

export interface UpsertResult {
  deal: DealDTO;
  created: boolean;
  storeSlug: string;
}

// Strip U+FFFD mojibake that leaks in from mis-decoded source titles — it
// poisons the SERP snippet and the Product JSON-LD name. All ingest sources
// (indiafreestuff, desidime, telegram, member submits) route through
// upsertFromIngest, so one guard here covers every writer.
const deMojibake = (s: string): string => s.replace(/�/g, '').replace(/\s+/g, ' ').trim();

// Admin panel/URLs may send status as kebab or lowercase ("pending-review");
// the DB enum is UPPER_SNAKE ("PENDING_REVIEW"). Normalise so the query doesn't
// blow up with a Prisma enum error. Unknown values pass through unchanged.
const DEAL_STATUSES = ['LIVE', 'EXPIRED', 'PENDING_REVIEW', 'DRAFT'];
function normStatus(s: string): string {
  const up = s.trim().toUpperCase().replace(/-/g, '_');
  return DEAL_STATUSES.includes(up) ? up : s;
}

export interface DealListQuery {
  feed?: DealFeed;
  cursor?: number;
  store?: string;
  category?: string;
  q?: string;
  limit?: number;
  sort?: string;
  maxPrice?: number;
  coupon?: boolean;
}

@Injectable()
export class DealsService {
  constructor(private readonly prisma: PrismaService) {}

  list(q: DealListQuery): Promise<Paginated<DealDTO>> {
    const where: Record<string, unknown> = { status: 'LIVE' };
    if (q.feed === 'hot') where.isHot = true;
    if (q.feed === 'super') where.isSuper = true;
    if (q.maxPrice && q.maxPrice > 0) where.price = { gt: 0, lte: q.maxPrice };
    if (q.coupon) where.AND = [{ couponNote: { not: null } }, { NOT: { couponNote: '' } }];
    if (q.store) where.store = { slug: q.store };
    if (q.category) where.categories = { some: { category: { slug: q.category } } };
    if (q.q && q.q.trim()) {
      const term = q.q.trim();
      where.OR = [
        { title: { contains: term, mode: 'insensitive' } },
        { description: { contains: term, mode: 'insensitive' } },
      ];
    }
    return paginateDeals(this.prisma, where, q.cursor, q.limit, q.sort);
  }

  // Top 100 LIVE deals that pass the web's quality gate (price, image,
  // <=120 days, >=20% off or >=200c copy). GSC-proven pages go first, then
  // outbound clicks fill only if fewer than 100 pins qualify (pins = full set now).
  // Pins skip the age gate and the discount/copy filter: Google already
  // ranks them, so ageing them out of the sitemap at day 120 would drop
  // the only deal pages with impressions (2026-11-11).
  // ponytail: 400-row scan filtered in JS; fine at this size.
  async topIndexable(limit = 100): Promise<{ slug: string; title: string }[]> {
    const pinWhere = { status: 'LIVE' as const, price: { not: null }, image: { not: null } };
    const where = { ...pinWhere, createdAt: { gte: new Date(Date.now() - 120 * 86_400_000) } };
    const select = { slug: true, title: true, price: true, mrp: true, discountPct: true, description: true };
    const [pinned, byClicks] = await Promise.all([
      this.prisma.deal.findMany({ where: { ...pinWhere, slug: { in: GSC_PROVEN_SLUGS } }, select }),
      this.prisma.deal.findMany({ where, orderBy: [{ clickCount: 'desc' }, { id: 'desc' }], take: 400, select }),
    ]);
    const pins = new Set(pinned.map((d) => d.slug));
    const seen = new Set<string>();
    return [...pinned, ...byClicks]
      .filter((d) => {
        if (seen.has(d.slug)) return false;
        seen.add(d.slug);
        if (pins.has(d.slug)) return true;
        const disc = d.discountPct ?? (d.mrp && d.price != null && d.mrp > d.price ? Math.round((1 - d.price / d.mrp) * 100) : null);
        return (disc != null && disc >= 20) || (d.description?.length ?? 0) >= 200;
      })
      .slice(0, limit)
      .map((d) => ({ slug: d.slug, title: d.title }));
  }

  async getBySlug(slug: string): Promise<DealDTO> {
    const deal = await this.prisma.deal.findFirst({
      // EXPIRED deals stay reachable; DRAFT/PENDING_REVIEW do not.
      where: { slug, status: { in: ['LIVE', 'EXPIRED'] } },
      include: dealInclude,
    });
    if (deal) return toDealDTO(deal);
    // Old/renamed slugs (bulk upsert rewrites slugs; GSC still crawls the old
    // ones → 404). Resolve to the current row so the web 301s to it.
    const moved = await this.findMovedSlug(slug);
    if (!moved) throw new NotFoundException('Deal not found');
    return toDealDTO(moved);
  }

  // ponytail: unique-match heuristic (ASIN-ish tail, then 4-word prefix); ambiguous → 404.
  private async findMovedSlug(slug: string) {
    const live = { status: { in: ['LIVE', 'EXPIRED'] as ('LIVE' | 'EXPIRED')[] } };
    const tail = slug.split('-').filter(Boolean).pop() || '';
    if (/^b0[a-z0-9]{4,8}$/i.test(tail)) {
      const r = await this.prisma.deal.findMany({ where: { ...live, productId: { startsWith: tail.toUpperCase() } }, include: dealInclude, take: 2 });
      if (r.length === 1) return r[0];
    }
    const words = slug.split('-').filter(Boolean);
    if (words.length < 4) return null;
    const r = await this.prisma.deal.findMany({ where: { ...live, slug: { startsWith: words.slice(0, 4).join('-') } }, include: dealInclude, take: 2 });
    return r.length === 1 ? r[0] : null;
  }

  // Create or update a deal from an ingest payload. Idempotent on
  // (store, productId), then slug. Records price history on price change.
  async upsertFromIngest(dto: IngestDealDto): Promise<UpsertResult> {
    if (!dto.title || !dto.affiliateUrl || !dto.slug || !dto.store) {
      throw new BadRequestException('title, affiliateUrl, slug and store are required');
    }

    const storeSlug = toStoreSlug(dto.store);
    const store = await this.prisma.store.upsert({
      where: { slug: storeSlug },
      update: {},
      create: { slug: storeSlug, name: titleCase(dto.store) },
    });

    const data = {
      slug: dto.slug,
      sourceSlug: dto.sourceSlug ?? null,
      title: deMojibake(dto.title),
      description: dto.description ? deMojibake(dto.description.replace(/\*\*/g, '')) : null,
      howTo: dto.howTo ?? [],
      image: dto.image ?? null,
      mrp: dto.mrp ?? null,
      price: dto.price ?? null,
      discountPct: dto.discountPct ?? null,
      couponCode: dto.couponCode ?? null,
      couponNote: dto.couponNote ?? null,
      // Auto-flag when not set: big discount or cheap loot = Super; good price = Hot.
      isSuper:
        dto.isSuper ??
        ((dto.discountPct != null && dto.discountPct >= 60) || (dto.price != null && dto.price <= 250)),
      isHot: dto.isHot ?? (dto.price != null && dto.price <= 500),
      status: mapStatus(dto.status),
      productId: dto.productId ?? null,
      affiliateUrl: dto.affiliateUrl,
      storeId: store.id,
    };

    const existing =
      (dto.productId
        ? await this.prisma.deal.findUnique({
            where: { store_product: { storeId: store.id, productId: dto.productId } },
          })
        : null) ?? (await this.prisma.deal.findUnique({ where: { slug: dto.slug } }));

    let id: number;
    let created = false;
    if (existing) {
      id = existing.id;
      // Never rewrite the slug of an existing deal: it is the indexed URL, and a
      // re-ingest under a new slug used to 404 the old page (SEO loss).
      const { slug: _keep, ...update } = data;
      await this.prisma.deal.update({ where: { id }, data: update });
      // log price history only when the price actually moved
      if (data.price != null && existing.price !== data.price) {
        await this.prisma.priceHistory.create({ data: { dealId: id, price: data.price } });
      }
    } else {
      const row = await this.prisma.deal.create({ data });
      id = row.id;
      created = true;
      if (data.price != null) {
        await this.prisma.priceHistory.create({ data: { dealId: id, price: data.price } });
      }
    }

    const full = await this.prisma.deal.findUniqueOrThrow({ where: { id }, include: dealInclude });
    return { deal: toDealDTO(full), created, storeSlug };
  }

  async expire(id: number): Promise<DealDTO> {
    const row = await this.prisma.deal.update({
      where: { id },
      data: { status: 'EXPIRED' },
      include: dealInclude,
    });
    return toDealDTO(row);
  }

  // Admin list — every status (LIVE/EXPIRED/PENDING_REVIEW/DRAFT), newest first.
  async adminList(opts: { limit?: number; cursor?: number; status?: string; q?: string }): Promise<DealDTO[]> {
    const where: Record<string, unknown> = {};
    if (opts.cursor) where.id = { lt: opts.cursor };
    if (opts.status) where.status = normStatus(opts.status);
    if (opts.q && opts.q.trim()) where.title = { contains: opts.q.trim(), mode: 'insensitive' };
    const rows = await this.prisma.deal.findMany({
      where,
      orderBy: { id: 'desc' },
      take: Math.min(opts.limit ?? 50, 100),
      include: dealInclude,
    });
    // submittedById has no Prisma relation — one extra lookup for the page's submitters.
    const ids = [...new Set(rows.map((r) => r.submittedById).filter((x): x is number => x != null))];
    const users = ids.length
      ? await this.prisma.user.findMany({ where: { id: { in: ids } }, select: { id: true, name: true, email: true } })
      : [];
    const who = new Map(users.map((u) => [u.id, u.name || u.email]));
    return rows.map((r) => ({
      ...toDealDTO(r),
      submittedBy: r.submittedById != null ? (who.get(r.submittedById) ?? `user #${r.submittedById}`) : null,
    }));
  }

  async setStatus(id: number, status: string): Promise<DealDTO> {
    const target = normStatus(status);
    const current = await this.prisma.deal.findUnique({
      where: { id },
      select: { status: true, image: true, price: true, submittedById: true },
    });
    if (!current) throw new NotFoundException('Deal not found');
    // A live page with no picture and no price is exactly the junk (e.g. a bare "amazon deal")
    // a reviewer is meant to catch — don't let it publish.
    if (target === 'LIVE' && (!current.image || current.price == null)) {
      throw new BadRequestException('Deal needs an image and a price before it can go live.');
    }
    const row = await this.prisma.deal.update({ where: { id }, data: { status: target as never }, include: dealInclude });
    // Pay the member who sent it in — once, when it first reaches LIVE. Deduped by the same
    // key tg-broadcast uses, so approval + the broadcast sweep can never both pay.
    if (target === 'LIVE' && current.status !== 'LIVE' && current.submittedById) {
      const uid = current.submittedById;
      try {
        await this.prisma.$transaction([
          this.prisma.pointEvent.create({ data: { userId: uid, kind: 'deal_submit', points: 1, dedupeKey: `deal_submit:${id}`, dealId: id } }),
          this.prisma.user.update({ where: { id: uid }, data: { points: { increment: 1 } } }),
        ]);
      } catch { /* already paid */ }
    }
    return toDealDTO(row);
  }

  // Hard delete — FK children (categories, priceHistory, clicks) cascade.
  async remove(id: number): Promise<{ id: number }> {
    const row = await this.prisma.deal.findUnique({ where: { id }, include: dealInclude });
    if (!row) throw new NotFoundException('Deal not found');
    await this.prisma.deal.delete({ where: { id } });
    return { id };
  }
}
