import type { Metadata } from "next";
import { Suspense } from "react";
import { EmptyState, ProductCard } from "@/components/catalog/cards";
import { Container, SectionLabel } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { features } from "@/content/site";
import { getCategories, getPublishedProducts, getSolutions } from "@/lib/queries";
import { ar } from "@/lib/text";
import Link from "next/link";

export const metadata: Metadata = {
  title: "المنتجات",
  description: "أرضيات خشبية، بلاط موكيت، أرضيات مطاطية، فينيل، وعشب صناعي من وِطاء.",
};

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; solution?: string; page?: string }>;
}) {
  return (
    <Suspense fallback={<Container className="py-16">جارٍ عرض المنتجات…</Container>}>
      <ProductIndex searchParams={searchParams} />
    </Suspense>
  );
}

async function ProductIndex({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; solution?: string; page?: string }>;
}) {
  const rawParams = await searchParams;
  // While solutions are hidden, ignore any old ?solution= links.
  const params = features.solutions ? rawParams : { ...rawParams, solution: undefined };
  const [categories, allSolutions, products] = await Promise.all([
    getCategories(),
    getSolutions(),
    getPublishedProducts(),
  ]);
  const solutions = features.solutions ? allSolutions : [];
  const pageSize = 12;
  const page = Math.max(1, Number(params.page) || 1);
  const filtered = products.filter((product) => {
    const categoryOk = !params.category || product.category.slug === params.category;
    const solutionOk = !params.solution || product.solutions.some((solution) => solution.slug === params.solution);
    return categoryOk && solutionOk;
  });
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * pageSize, current * pageSize);

  return (
    <Container className="py-14 md:py-20">
      <Reveal>
        <SectionLabel>المنتجات</SectionLabel>
        <h1 className="text-4xl font-medium md:text-5xl">المواد</h1>
        <p className="mt-4 max-w-2xl text-muted">
          تصنيفات الأرضيات كما تُستخدم، لا كشبكة متجر. اختر المادة أو ابدأ من المساحة التي تجهّزها.
        </p>
      </Reveal>
      <div className="mt-8 flex flex-wrap gap-2" aria-label="تصفية حسب التصنيف">
        <FilterLink href="/products" current={!params.category && !params.solution}>
          الكل
        </FilterLink>
        {categories.map((category) => (
          <FilterLink
            key={category.id}
            href={`/products?category=${category.slug}`}
            current={params.category === category.slug}
          >
            {ar(category.name)}
          </FilterLink>
        ))}
      </div>
      {solutions.length ? (
      <div className="mt-4 flex flex-wrap gap-2" aria-label="تصفية حسب الحل">
        {solutions.map((solution) => (
          <FilterLink
            key={solution.id}
            href={`/products?solution=${solution.slug}${params.category ? `&category=${params.category}` : ""}`}
            current={params.solution === solution.slug}
          >
            {ar(solution.name)}
          </FilterLink>
        ))}
      </div>
      ) : null}
      {visible.length ? (
        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((product, index) => (
            <Reveal key={product.id} delayMs={(index % 3) * 80}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-12">
          <EmptyState
            title="لا توجد مواد منشورة بعد"
            body="يمكن طلب عرض سعر أو عينة الآن، وتُضاف المواد إلى الكتالوج عند تجهيزها."
            href="/contact?intent=quote"
            action="اطلب عرض سعر"
          />
        </div>
      )}
      {pages > 1 ? (
        <nav className="mt-12 flex items-center justify-between" aria-label="صفحات المنتجات">
          <PageLink page={current - 1} disabled={current === 1} params={params}>
            السابق
          </PageLink>
          <p className="font-latin text-sm text-muted">
            {current} / {pages}
          </p>
          <PageLink page={current + 1} disabled={current === pages} params={params}>
            التالي
          </PageLink>
        </nav>
      ) : null}
    </Container>
  );
}

function FilterLink({ href, current, children }: { href: string; current: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={current ? "true" : undefined}
      className={`filter-pill inline-flex min-h-11 items-center rounded-md px-3 text-sm ${current ? "bg-accent text-ivory" : "bg-surface text-charcoal"}`}
    >
      {children}
    </Link>
  );
}

function PageLink({
  page,
  disabled,
  params,
  children,
}: {
  page: number;
  disabled: boolean;
  params: { category?: string; solution?: string };
  children: React.ReactNode;
}) {
  if (disabled) return <span className="text-sm text-taupe">{children}</span>;
  const query = new URLSearchParams();
  if (params.category) query.set("category", params.category);
  if (params.solution) query.set("solution", params.solution);
  query.set("page", String(page));
  return (
    <Link href={`/products?${query.toString()}`} className="text-sm text-accent">
      {children}
    </Link>
  );
}
