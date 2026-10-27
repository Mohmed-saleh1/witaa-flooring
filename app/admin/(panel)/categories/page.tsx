import type { Metadata } from "next";
import Link from "next/link";
import { IconCategories, IconChevron, IconExternal } from "@/components/admin/icons";
import { FrameImage } from "@/components/ui/media";
import { cn } from "@/lib/cn";
import { listCategoriesAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";
import { toneForSlug } from "@/lib/types";

export const metadata: Metadata = { title: "التصنيفات", robots: { index: false } };

export default async function CategoriesPage() {
  const categories = await listCategoriesAdmin();
  const productTotal = categories.reduce((sum, category) => sum + category.productCount, 0);
  const missingImages = categories.filter((category) => !category.image).length;

  const stats = [
    {
      label: "التصنيفات",
      value: categories.length,
      hint: categories.length ? "تظهر في الموقع بهذا الترتيب" : "لم يُضف تصنيف بعد",
      warn: false,
    },
    {
      label: "منتجات مرتبطة",
      value: productTotal,
      hint: categories.length === 0 ? "لا تصنيفات بعد" : productTotal ? "موزعة على التصنيفات" : "لم يُربط منتج بعد",
      warn: categories.length > 0 && productTotal === 0,
    },
    {
      label: "بلا صورة",
      value: missingImages,
      hint: categories.length === 0 ? "لا تصنيفات بعد" : missingImages ? "أضف صورة لكل تصنيف" : "كل التصنيفات لها صورة",
      warn: missingImages > 0,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <header className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-sm text-taupe">
            <span className="h-px w-8 bg-taupe" aria-hidden />
            الكتالوج
          </p>
          <h1 className="mt-3 text-3xl font-medium md:text-4xl">التصنيفات</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            مجموعات المواد كما يراها الزوار. الرقم على البطاقة هو ترتيب الظهور في الصفحة الرئيسية وصفحة المنتجات.
          </p>
        </div>
        <Link
          href="/admin/categories/new"
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-md bg-charcoal px-4 text-sm text-ivory"
        >
          تصنيف جديد
        </Link>
      </header>

      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <li
            key={stat.label}
            className={cn(
              "rounded-lg border p-5",
              stat.warn ? "border-[#c4a574] bg-[#fbf6ee]" : "border-border bg-surface",
            )}
          >
            <p className="text-sm text-muted">{stat.label}</p>
            <p className={cn("font-latin mt-3 text-3xl leading-none font-medium", stat.warn && "text-warning")}>{stat.value}</p>
            <p className="mt-3 text-sm text-muted">{stat.hint}</p>
          </li>
        ))}
      </ul>

      {categories.length ? (
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {categories.map((category) => {
            const name = ar(category.name);
            const description = ar(category.description);
            return (
              <li key={category.id} className="overflow-hidden rounded-lg border border-border bg-surface">
                <Link
                  href={`/admin/categories/${category.id}`}
                  aria-label={`تعديل ${name}`}
                  className="group block transition-colors hover:bg-background"
                >
                  <div
                    className={cn(
                      "material relative aspect-[5/3]",
                      !category.image && `tone-${toneForSlug(category.slug)}`,
                    )}
                  >
                    {category.image ? (
                      <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.03]">
                        <FrameImage
                          src={category.image}
                          alt=""
                          sizes="(min-width: 768px) 40vw, 100vw"
                        />
                      </div>
                    ) : null}
                    <span className="absolute top-3 start-3 z-10 rounded-full bg-charcoal/80 px-2.5 py-0.5 font-latin text-xs text-ivory">
                      <span className="sr-only">الترتيب </span>
                      {String(category.sortOrder).padStart(2, "0")}
                    </span>
                    {!category.image ? (
                      <span className="absolute bottom-3 start-3 z-10 rounded-full bg-ivory/90 px-2.5 py-0.5 text-xs text-warning">
                        بلا صورة
                      </span>
                    ) : null}
                  </div>
                  <div className="flex items-start justify-between gap-4 px-5 pt-5">
                    <div className="min-w-0">
                      <h2 className="text-xl font-medium transition-colors group-hover:text-accent">{name}</h2>
                      {description ? <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{description}</p> : null}
                    </div>
                    <IconChevron className="mt-1 text-taupe transition-colors group-hover:text-charcoal" />
                  </div>
                  <p className={cn("px-5 pt-4 pb-5 text-sm", category.productCount === 0 ? "text-warning" : "text-muted")}>
                    <ProductCount count={category.productCount} />
                  </p>
                </Link>
                <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-3">
                  <span className="font-latin truncate text-xs text-taupe">{category.slug}</span>
                  <Link
                    href={`/products/${category.slug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm text-muted hover:text-charcoal"
                  >
                    <IconExternal />
                    في الموقع
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-5 rounded-lg border border-border bg-surface px-6 py-14 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-md bg-background text-accent">
            <IconCategories />
          </span>
          <h2 className="mt-5 text-2xl font-medium">لا توجد تصنيفات بعد</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
            أضف مجموعة مواد ليظهر الكتالوج في الصفحة الرئيسية وصفحة المنتجات.
          </p>
          <Link
            href="/admin/categories/new"
            className="mt-6 inline-flex min-h-11 items-center rounded-md bg-charcoal px-4 text-sm text-ivory"
          >
            تصنيف جديد
          </Link>
        </div>
      )}
    </div>
  );
}

function ProductCount({ count }: { count: number }) {
  if (count === 0) return "لا منتجات مرتبطة";
  if (count === 1) return "منتج واحد";
  if (count === 2) return "منتجان";
  const word = count <= 10 ? "منتجات" : "منتجًا";
  return (
    <>
      <span className="font-latin">{count}</span> {word}
    </>
  );
}
