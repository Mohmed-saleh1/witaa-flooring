import type { Metadata } from "next";
import Link from "next/link";
import { IconChevron, IconExternal } from "@/components/admin/icons";
import { FrameImage } from "@/components/ui/media";
import { cn } from "@/lib/cn";
import { listSolutionsAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";
import { toneForSlug } from "@/lib/types";

export const metadata: Metadata = { title: "الحلول", robots: { index: false } };

type SolutionRow = Awaited<ReturnType<typeof listSolutionsAdmin>>[number];

export default async function AdminSolutionsPage() {
  const solutions = await listSolutionsAdmin();
  const linked = solutions.filter((solution) => solution.productSolutions.length > 0).length;
  const complete = solutions.filter(isComplete).length;
  const unlinked = solutions.length - linked;
  const incomplete = solutions.length - complete;

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-sm text-taupe">
            <span className="h-px w-8 bg-taupe" aria-hidden />
            الكتالوج
          </p>
          <h1 className="mt-3 text-3xl font-medium md:text-4xl">الحلول</h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            المساحات التي يراها الزائر. الترتيب هنا هو ترتيب صفحة الحلول، والحل الأول يظهر بعرض أكبر.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/solutions"
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm text-muted transition-colors hover:text-charcoal"
          >
            <IconExternal />
            عرض في الموقع
          </Link>
          <Link
            href="/admin/solutions/new"
            className="inline-flex min-h-11 items-center rounded-md bg-charcoal px-4 text-sm text-ivory transition-colors hover:bg-[#3a3835]"
          >
            حل جديد
          </Link>
        </div>
      </div>

      {solutions.length ? (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Stat value={solutions.length} label="الحلول" hint="كما تظهر في صفحة الحلول" />
            <Stat
              value={linked}
              label="مرتبطة بمنتجات"
              hint={unlinked === 0 ? "كل الحلول مرتبطة بمنتج" : countPhrase(unlinked, "حل بلا منتجات", "حلان بلا منتجات", "حلول بلا منتجات")}
            />
            <Stat
              value={complete}
              label="مكتملة"
              hint={
                incomplete === 0
                  ? "صورة واحتياج ومنتج في كل حل"
                  : countPhrase(incomplete, "حل يحتاج إكمالًا", "حلان يحتاجان إكمالًا", "حلول تحتاج إكمالًا")
              }
              warn={incomplete > 0}
            />
          </div>

          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {solutions.map((solution, index) => (
              <SolutionCard key={solution.id} solution={solution} index={index} featured={index === 0} />
            ))}
          </ul>
        </>
      ) : (
        <section className="mt-8 rounded-lg border border-dashed border-border bg-surface px-6 py-16 text-center">
          <h2 className="text-2xl font-medium">لا توجد حلول بعد</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted">
            أضف المساحة الأولى ليظهر للزائر أين تُستخدم الأرضية، ثم اربطها بالمنتجات المناسبة.
          </p>
          <Link
            href="/admin/solutions/new"
            className="mt-6 inline-flex min-h-11 items-center rounded-md bg-charcoal px-4 text-sm text-ivory transition-colors hover:bg-[#3a3835]"
          >
            حل جديد
          </Link>
        </section>
      )}
    </div>
  );
}

function Stat({ value, label, hint, warn = false }: { value: number; label: string; hint: string; warn?: boolean }) {
  return (
    <div className={cn("rounded-lg border p-5", warn ? "border-[#c4a574] bg-[#fbf6ee]" : "border-border bg-surface")}>
      <p className="font-latin text-3xl leading-none font-medium tracking-tight">{value}</p>
      <p className="mt-3 text-sm">{label}</p>
      <p className="mt-1 text-sm text-muted">{hint}</p>
    </div>
  );
}

function SolutionCard({ solution, index, featured }: { solution: SolutionRow; index: number; featured: boolean }) {
  const name = ar(solution.name);
  const description = ar(solution.description);
  const image = solution.images[0];
  const tone = toneForSlug(solution.slug);
  const products = solution.productSolutions.length;
  const needs = solution.requirements.length;
  const photos = solution.images.length;

  return (
    <li className={cn(featured && "md:col-span-2")}>
      <Link
        href={`/admin/solutions/${solution.id}`}
        className={cn(
          "group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-[#b7ab9c]",
          featured && "md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]",
        )}
      >
        <div
          className={cn(
            "frame-zoom relative overflow-hidden",
            `tone-${tone}`,
            featured ? "aspect-[5/3] md:aspect-auto md:h-full md:min-h-[22rem]" : "aspect-[5/3]",
          )}
        >
          {image?.src ? (
            <FrameImage
              src={image.src}
              alt={ar(image.alt, name)}
              priority={featured}
              sizes={featured ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 40vw, 100vw"}
            />
          ) : null}
          <span className="absolute top-3 start-3 z-10 rounded-md bg-charcoal/75 px-2 py-0.5 font-latin text-xs text-ivory">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className={cn("flex flex-1 flex-col p-5", featured && "md:justify-end md:p-8")}>
          <div className="flex items-start justify-between gap-3">
            <h2 className={cn("font-medium transition-colors group-hover:text-accent", featured ? "text-2xl md:text-3xl" : "text-xl")}>
              {name}
            </h2>
            <IconChevron className="mt-1 text-taupe transition-colors group-hover:text-charcoal" />
          </div>
          {description ? (
            <p className={cn("text-muted", featured ? "mt-3 max-w-md" : "mt-2 line-clamp-2 text-sm")}>{description}</p>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-2">
            <Chip warn={products === 0}>{countPhrase(products, "منتج واحد", "منتجان", "منتجات", "بلا منتجات")}</Chip>
            <Chip warn={needs === 0}>{countPhrase(needs, "احتياج واحد", "احتياجان", "احتياجات", "بلا احتياج")}</Chip>
            <Chip warn={photos === 0}>{countPhrase(photos, "صورة واحدة", "صورتان", "صور", "بلا صورة")}</Chip>
          </div>
          <p className="font-latin mt-auto pt-4 text-xs text-taupe">{solution.slug}</p>
        </div>
      </Link>
    </li>
  );
}

function Chip({ warn, children }: { warn?: boolean; children: React.ReactNode }) {
  return (
    <span className={cn("rounded-full px-2.5 py-0.5 text-xs", warn ? "bg-[#efe2cc] text-warning" : "bg-background text-muted")}>
      {children}
    </span>
  );
}

function isComplete(solution: SolutionRow) {
  return solution.images.length > 0 && solution.requirements.length > 0 && solution.productSolutions.length > 0;
}

function countPhrase(count: number, one: string, two: string, many: string, zero = "") {
  if (count === 0) return zero;
  if (count === 1) return one;
  if (count === 2) return two;
  return `${count} ${many}`;
}
