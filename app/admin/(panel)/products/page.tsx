import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { IconExternal, IconPlus } from "@/components/admin/icons";
import { FrameImage } from "@/components/ui/media";
import { cn } from "@/lib/cn";
import { formatSar } from "@/lib/format";
import { availabilityLabels } from "@/lib/labels";
import { listProductsAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";
import { toneForSlug, type Availability } from "@/lib/types";

export const metadata: Metadata = { title: "المنتجات", robots: { index: false } };

type CatalogSearch = {
  status?: string;
  featured?: string;
  category?: string;
  q?: string;
};

export default function AdminProductsPage({ searchParams }: { searchParams: Promise<CatalogSearch> }) {
  return (
    <Suspense fallback={<ProductsFallback />}>
      <ProductCatalog searchParams={searchParams} />
    </Suspense>
  );
}

async function ProductCatalog({ searchParams }: { searchParams: Promise<CatalogSearch> }) {
  const params = await searchParams;
  const products = await listProductsAdmin();
  const filters = readFilters(params);
  const categories = categoryOptions(products);
  const visible = products.filter((product) => matches(product, filters));
  const publishedCount = products.filter((product) => product.published).length;
  const draftCount = products.length - publishedCount;
  const featuredCount = products.filter((product) => product.featured).length;
  const base = { category: filters.category, q: filters.q };
  const hasFilters = Boolean(filters.status || filters.featured || filters.category || filters.q);

  const stats = [
    {
      key: "all",
      label: "الكل",
      value: products.length,
      href: catalogHref(base),
      active: !filters.status && !filters.featured,
      warn: false,
    },
    {
      key: "published",
      label: "منشور",
      value: publishedCount,
      href: catalogHref(filters.status === "published" ? base : { ...base, status: "published" }),
      active: filters.status === "published",
      warn: false,
    },
    {
      key: "draft",
      label: "مسودة",
      value: draftCount,
      href: catalogHref(filters.status === "draft" ? base : { ...base, status: "draft" }),
      active: filters.status === "draft",
      warn: true,
    },
    {
      key: "featured",
      label: "مميز",
      value: featuredCount,
      href: catalogHref(filters.featured ? base : { ...base, featured: true }),
      active: filters.featured,
      warn: false,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-sm text-taupe">
            <span className="h-px w-8 bg-taupe" aria-hidden />
            الكتالوج
          </p>
          <h1 className="mt-3 text-3xl font-medium md:text-4xl">المنتجات</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            المواد التي يراها الزوار، والمسودات التي تبقى داخل لوحة التحكم حتى تنشرها.
          </p>
        </div>
        {products.length ? (
          <Link
            href="/admin/products/new"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-md bg-charcoal px-4 text-sm text-ivory transition-colors hover:bg-[#3a3936] sm:self-auto"
          >
            <IconPlus />
            منتج جديد
          </Link>
        ) : null}
      </div>

      {products.length ? (
        <>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <Link
                key={stat.key}
                href={stat.href}
                aria-current={stat.active ? "true" : undefined}
                className={cn(
                  "rounded-lg border p-4 transition-colors",
                  stat.active ? "border-[#c4a574] bg-[#fbf6ee]" : "border-border bg-surface hover:border-[#b7ab9c]",
                )}
              >
                <p className={cn("font-latin text-3xl leading-none font-medium", stat.warn && stat.value > 0 && "text-warning")}>
                  {stat.value}
                </p>
                <p className="mt-3 text-sm text-muted">{stat.label}</p>
              </Link>
            ))}
          </div>

          <section className="mt-4 rounded-lg border border-border bg-surface p-4">
            <form method="get" action="/admin/products" className="flex flex-col gap-2 sm:flex-row">
              {filters.status ? <input type="hidden" name="status" value={filters.status} /> : null}
              {filters.featured ? <input type="hidden" name="featured" value="1" /> : null}
              {filters.category ? <input type="hidden" name="category" value={filters.category} /> : null}
              <label className="sr-only" htmlFor="product-search">
                بحث في المنتجات
              </label>
              <input
                id="product-search"
                type="search"
                name="q"
                defaultValue={filters.q ?? ""}
                placeholder="ابحث بالاسم أو الرابط"
                autoComplete="off"
                className="min-h-11 w-full rounded-md border border-border bg-background px-3 text-sm transition-colors hover:border-[#b7ab9c]"
              />
              <button
                type="submit"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-background px-4 text-sm transition-colors hover:border-[#b7ab9c]"
              >
                بحث
              </button>
            </form>
            {categories.length ? (
              <div className="mt-3 flex flex-wrap gap-2" aria-label="تصفية حسب التصنيف">
                <FilterChip
                  href={catalogHref({ status: filters.status, featured: filters.featured, q: filters.q })}
                  current={!filters.category}
                >
                  كل التصنيفات
                </FilterChip>
                {categories.map((category) => (
                  <FilterChip
                    key={category.id}
                    href={catalogHref({
                      status: filters.status,
                      featured: filters.featured,
                      q: filters.q,
                      category: filters.category === category.id ? undefined : category.id,
                    })}
                    current={filters.category === category.id}
                  >
                    {category.name}
                  </FilterChip>
                ))}
              </div>
            ) : null}
          </section>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">{resultLabel(visible.length, hasFilters)}</p>
            {hasFilters ? (
              <Link href="/admin/products" className="text-sm text-accent hover:text-accent-strong">
                مسح التصفية
              </Link>
            ) : null}
          </div>

          {visible.length ? (
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((product) => (
                <li key={product.id} className="min-w-0">
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-4 rounded-lg border border-dashed border-border bg-surface px-6 py-16 text-center">
              <p className="text-lg font-medium">لا توجد منتجات مطابقة</p>
              <p className="mt-2 text-sm text-muted">جرّب اسمًا آخر، أو امسح التصفية لعرض الكتالوج كاملًا.</p>
              <Link
                href="/admin/products"
                className="mt-6 inline-flex min-h-11 items-center rounded-md border border-border bg-background px-4 text-sm"
              >
                عرض كل المنتجات
              </Link>
            </div>
          )}
        </>
      ) : (
        <section className="relative mt-8 overflow-hidden rounded-lg bg-charcoal text-ivory">
          <div className="pointer-events-none absolute -top-20 start-0 size-64 rounded-full bg-accent/35 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute inset-4 border border-ivory/15 md:inset-5" aria-hidden />
          <div className="relative flex flex-col gap-8 px-8 py-10 sm:flex-row sm:items-end sm:justify-between md:px-12 md:py-12">
            <div className="max-w-lg">
              <p className="text-sm text-taupe">الكتالوج فارغ</p>
              <h2 className="mt-3 text-3xl font-medium">أضف أول مادة</h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                تبقى المسودة هنا حتى تنشرها، ثم تظهر في صفحة المنتجات.
              </p>
            </div>
            <Link
              href="/admin/products/new"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-md bg-ivory px-4 text-sm text-charcoal sm:self-auto"
            >
              <IconPlus />
              منتج جديد
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

function ProductCard({ product }: { product: Awaited<ReturnType<typeof listProductsAdmin>>[number] }) {
  const name = ar(product.name);
  const material = ar(product.material);
  const category = product.category ? ar(product.category.name) : "بدون تصنيف";
  const price = formatSar(product.priceSar);
  const image = product.images[0];
  const colors = product.colors.filter((color) => /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(color.hex));

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-[#b7ab9c]">
      <Link href={`/admin/products/${product.id}`} className="group/media flex flex-1 flex-col">
        <div className={cn("material relative aspect-[3/2] min-h-0", !image && `tone-${toneForSlug(product.slug)}`)}>
          {image ? (
            <div className="absolute inset-0 transition-transform duration-300 group-hover/media:scale-[1.04]">
              <FrameImage
                src={image.src}
                alt={ar(image.alt, name)}
                sizes="(min-width: 1280px) 22rem, (min-width: 640px) 45vw, 100vw"
              />
            </div>
          ) : null}
          <span className="absolute bottom-7 start-7 z-10 max-w-[68%] truncate text-xs text-ivory drop-shadow-[0_1px_1px_rgb(36_35_33/45%)]">
            {category}
          </span>
          <div className="absolute top-7 end-7 z-10 flex flex-col items-end gap-1.5">
            <span
              className={cn(
                "rounded-full px-2.5 py-0.5 text-xs",
                product.published ? "bg-ivory/95 text-success" : "bg-[#efe2cc] text-warning",
              )}
            >
              {product.published ? "منشور" : "مسودة"}
            </span>
            {product.featured ? <span className="rounded-full bg-ivory/95 px-2.5 py-0.5 text-xs text-charcoal">مميز</span> : null}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-4">
          <h2 className="text-lg leading-snug font-medium transition-colors group-hover/media:text-accent">{name}</h2>
          {material && material !== name ? <p className="mt-1 line-clamp-1 text-sm text-muted">{material}</p> : null}
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
            <span className={availabilityTone(product.availability)}>{availabilityLabels[product.availability]}</span>
            {price ? <span className="font-latin">{price}</span> : null}
          </div>
          {colors.length ? (
            <div className="mt-3 flex items-center gap-1.5" aria-hidden>
              {colors.slice(0, 6).map((color) => (
                <span
                  key={`${color.hex}-${ar(color.name)}`}
                  title={ar(color.name)}
                  className="size-3.5 rounded-full ring-1 ring-black/10"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
              {colors.length > 6 ? <span className="font-latin text-xs text-taupe">+{colors.length - 6}</span> : null}
            </div>
          ) : null}
          <p className="mt-3 truncate font-latin text-xs text-taupe">{product.slug}</p>
        </div>
      </Link>
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-border px-4 py-2.5">
        <time dateTime={toIso(product.updatedAt)} className="text-xs text-taupe">
          حُدّث {formatWhen(product.updatedAt)}
        </time>
        {product.published ? (
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-sm text-accent transition-colors hover:text-accent-strong"
          >
            عرض في الموقع
            <IconExternal />
          </Link>
        ) : (
          <span className="text-xs text-taupe">لن يظهر في الموقع</span>
        )}
      </div>
    </article>
  );
}

function FilterChip({ href, current, children }: { href: string; current: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={current ? "true" : undefined}
      className={cn(
        "inline-flex min-h-9 items-center rounded-full px-3 text-sm transition-colors",
        current ? "bg-charcoal text-ivory" : "bg-background text-charcoal hover:bg-[#ebe4d8]",
      )}
    >
      {children}
    </Link>
  );
}

function ProductsFallback() {
  return (
    <div className="mx-auto max-w-6xl" aria-busy="true">
      <h1 className="text-3xl font-medium md:text-4xl">المنتجات</h1>
      <p className="mt-3 text-sm text-muted">جارٍ تحميل المنتجات…</p>
    </div>
  );
}

type Filters = {
  status?: "published" | "draft";
  featured: boolean;
  category?: string;
  q?: string;
};

function readFilters(params: CatalogSearch): Filters {
  return {
    status: params.status === "published" || params.status === "draft" ? params.status : undefined,
    featured: params.featured === "1",
    category: params.category || undefined,
    q: params.q?.trim() || undefined,
  };
}

function catalogHref(filters: Partial<Filters>) {
  const query = new URLSearchParams();
  if (filters.status) query.set("status", filters.status);
  if (filters.featured) query.set("featured", "1");
  if (filters.category) query.set("category", filters.category);
  if (filters.q) query.set("q", filters.q);
  const value = query.toString();
  return value ? `/admin/products?${value}` : "/admin/products";
}

function categoryOptions(products: Awaited<ReturnType<typeof listProductsAdmin>>) {
  const map = new Map<string, { id: string; name: string; sortOrder: number }>();
  for (const product of products) {
    if (!product.category || map.has(product.category.id)) continue;
    map.set(product.category.id, {
      id: product.category.id,
      name: ar(product.category.name),
      sortOrder: product.category.sortOrder,
    });
  }
  return [...map.values()].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name, "ar"));
}

function matches(product: Awaited<ReturnType<typeof listProductsAdmin>>[number], filters: Filters) {
  if (filters.status === "published" && !product.published) return false;
  if (filters.status === "draft" && product.published) return false;
  if (filters.featured && !product.featured) return false;
  if (filters.category && product.categoryId !== filters.category) return false;
  if (!filters.q) return true;
  const needle = filters.q.toLowerCase();
  const haystack = [ar(product.name), ar(product.material), product.slug, product.category ? ar(product.category.name) : ""]
    .join(" ")
    .toLowerCase();
  return haystack.includes(needle);
}

function availabilityTone(availability: Availability) {
  if (availability === "available") return "text-success";
  if (availability === "unavailable") return "text-error";
  return "text-muted";
}

function resultLabel(count: number, filtered: boolean) {
  const place = filtered ? "ضمن التصفية" : "في الكتالوج";
  if (count === 0) return filtered ? "لا توجد منتجات ضمن التصفية" : "لا توجد منتجات";
  if (count === 1) return `منتج واحد ${place}`;
  if (count === 2) return `منتجان ${place}`;
  return (
    <>
      <span className="font-latin text-charcoal">{count}</span> {count <= 10 ? "منتجات" : "منتجًا"} {place}
    </>
  );
}

function formatWhen(value: Date | string) {
  const date = value instanceof Date ? value : new Date(value);
  return new Intl.DateTimeFormat("ar", {
    day: "numeric",
    month: "short",
    numberingSystem: "latn",
  }).format(date);
}

function toIso(value: Date | string) {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}
