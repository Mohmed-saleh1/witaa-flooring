import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { IconExternal, IconPlus, IconProjects } from "@/components/admin/icons";
import { FrameImage } from "@/components/ui/media";
import { cn } from "@/lib/cn";
import { listProjectsAdmin } from "@/lib/queries";
import { firstImage } from "@/lib/media";
import { ar } from "@/lib/text";
import { toneForSlug } from "@/lib/types";

export const metadata: Metadata = { title: "المشاريع", robots: { index: false } };

type ProjectSearch = {
  status?: string;
  photos?: string;
  type?: string;
  q?: string;
};

export default function AdminProjectsPage({ searchParams }: { searchParams: Promise<ProjectSearch> }) {
  return (
    <Suspense fallback={<ProjectsFallback />}>
      <ProjectArchive searchParams={searchParams} />
    </Suspense>
  );
}

async function ProjectArchive({ searchParams }: { searchParams: Promise<ProjectSearch> }) {
  const params = await searchParams;
  const projects = await listProjectsAdmin();
  const filters = readFilters(params);
  const types = typeOptions(projects);
  const visible = projects.filter((project) => matches(project, filters));
  const publishedCount = projects.filter((project) => project.published).length;
  const draftCount = projects.length - publishedCount;
  const missingPhotos = projects.filter((project) => !coverOf(project)).length;
  const kept = { type: filters.type, q: filters.q };
  const hasFilters = Boolean(filters.status || filters.missingPhotos || filters.type || filters.q);

  const stats = [
    {
      key: "all",
      label: "الكل",
      value: projects.length,
      href: archiveHref(kept),
      active: !filters.status && !filters.missingPhotos,
      warn: false,
    },
    {
      key: "published",
      label: "منشور",
      value: publishedCount,
      href: archiveHref(filters.status === "published" ? kept : { ...kept, status: "published" }),
      active: filters.status === "published",
      warn: false,
    },
    {
      key: "draft",
      label: "مسودة",
      value: draftCount,
      href: archiveHref(filters.status === "draft" ? kept : { ...kept, status: "draft" }),
      active: filters.status === "draft",
      warn: true,
    },
    {
      key: "photos",
      label: "بلا صورة",
      value: missingPhotos,
      href: archiveHref(filters.missingPhotos ? kept : { ...kept, missingPhotos: true }),
      active: filters.missingPhotos,
      warn: true,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-sm text-taupe">
            <span className="h-px w-8 bg-taupe" aria-hidden />
            الأعمال المنفّذة
          </p>
          <h1 className="mt-3 text-3xl font-medium md:text-4xl">المشاريع</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            لا تنشر إلا مشروعًا حقيقيًا تم توريده أو تنفيذه. المسودات تبقى هنا حتى تجهز.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm text-muted transition-colors hover:text-charcoal"
          >
            <IconExternal />
            عرض في الموقع
          </Link>
          <Link
            href="/admin/projects/new"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-md bg-charcoal px-4 text-sm text-ivory transition-colors hover:bg-[#3a3936] sm:self-auto"
          >
            <IconPlus />
            مشروع جديد
          </Link>
        </div>
      </div>

      {projects.length ? (
        <>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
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

          {publishedCount === 0 ? (
            <p className="mt-4 rounded-lg border border-[#c4a574] bg-[#fbf6ee] px-4 py-3 text-sm text-warning">
              لا مشروع منشور بعد. انشر عملًا منفّذًا ليظهر في صفحة المشاريع.
            </p>
          ) : null}

          <section className="mt-4 rounded-lg border border-border bg-surface p-4">
            <form method="get" action="/admin/projects" className="flex flex-col gap-2 sm:flex-row">
              {filters.status ? <input type="hidden" name="status" value={filters.status} /> : null}
              {filters.missingPhotos ? <input type="hidden" name="photos" value="0" /> : null}
              {filters.type ? <input type="hidden" name="type" value={filters.type} /> : null}
              <label className="sr-only" htmlFor="project-search">
                بحث في المشاريع
              </label>
              <input
                id="project-search"
                type="search"
                name="q"
                defaultValue={filters.q ?? ""}
                placeholder="ابحث بالاسم أو المكان أو الرابط"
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
            {types.length > 1 ? (
              <div className="mt-3 flex flex-wrap gap-2" aria-label="تصفية حسب النوع">
                <FilterChip href={archiveHref({ status: filters.status, missingPhotos: filters.missingPhotos, q: filters.q })} current={!filters.type}>
                  كل الأنواع
                </FilterChip>
                {types.map((type) => (
                  <FilterChip
                    key={type}
                    href={archiveHref({
                      status: filters.status,
                      missingPhotos: filters.missingPhotos,
                      q: filters.q,
                      type: filters.type === type ? undefined : type,
                    })}
                    current={filters.type === type}
                  >
                    {type}
                  </FilterChip>
                ))}
              </div>
            ) : null}
          </section>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">{resultLabel(visible.length, hasFilters)}</p>
            {hasFilters ? (
              <Link href="/admin/projects" className="text-sm text-accent hover:text-accent-strong">
                مسح التصفية
              </Link>
            ) : null}
          </div>

          {visible.length ? (
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((project) => (
                <li key={project.id} className="min-w-0">
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-4 rounded-lg border border-dashed border-border bg-surface px-6 py-16 text-center">
              <h2 className="text-lg font-medium">لا توجد مشاريع مطابقة</h2>
              <p className="mt-2 text-sm text-muted">جرّب اسمًا أو مكانًا آخر، أو امسح التصفية لعرض كل المشاريع.</p>
              <Link
                href="/admin/projects"
                className="mt-6 inline-flex min-h-11 items-center rounded-md border border-border bg-background px-4 text-sm"
              >
                عرض كل المشاريع
              </Link>
            </div>
          )}
        </>
      ) : (
        <section className="relative mt-8 overflow-hidden rounded-lg bg-charcoal text-ivory">
          <div className="pointer-events-none absolute inset-4 border border-ivory/15 md:inset-5" aria-hidden />
          <div className="relative max-w-lg px-8 py-12 md:px-12 md:py-14">
            <p className="text-sm text-taupe">الأرشيف فارغ</p>
            <h2 className="mt-3 text-3xl font-medium">أضف أول مشروع</h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory/75">
              أضف عملًا تم توريده أو تنفيذه، ثم انشره ليظهر في صفحة المشاريع.
            </p>
            <Link
              href="/admin/projects/new"
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-md bg-ivory px-4 text-sm text-charcoal"
            >
              <IconPlus />
              مشروع جديد
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: ProjectRow }) {
  const name = ar(project.name);
  const location = ar(project.location);
  const type = ar(project.projectType);
  const description = ar(project.description);
  const image = coverOf(project);
  const photos = project.images.filter((item) => item.src.trim()).length;
  const tone = toneForSlug(project.slug);
  const showDescription = description && description !== name && description !== location;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-[#b7ab9c]">
      <Link href={`/admin/projects/${project.id}`} aria-label={`تعديل ${name}`} className="group/media flex flex-1 flex-col">
        <div className={cn("material relative aspect-[5/4] min-h-0", !image && `tone-${tone}`)}>
          {image ? (
            <div className="absolute inset-0 transition-transform duration-300 group-hover/media:scale-[1.04]">
              <FrameImage
                src={image.src}
                alt={ar(image.alt, name)}
                sizes="(min-width: 1280px) 22rem, (min-width: 640px) 45vw, 100vw"
              />
            </div>
          ) : (
            <span className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-6 text-center">
              <span
                className={cn(
                  "grid size-12 place-items-center rounded-md border",
                  tone === "stone" ? "border-charcoal/20" : "border-ivory/30",
                )}
              >
                <IconProjects />
              </span>
              <span className="w-full truncate text-sm">{type || "بلا صورة"}</span>
            </span>
          )}
          {image && type ? <span className="absolute bottom-7 start-7 z-10 max-w-[68%] truncate text-xs">{type}</span> : null}
          <span
            className={cn(
              "absolute top-7 end-7 z-10 rounded-full px-2.5 py-0.5 text-xs",
              project.published ? "bg-ivory/95 text-success" : "bg-[#efe2cc] text-warning",
            )}
          >
            {project.published ? "منشور" : "مسودة"}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-4">
          <h2 className="text-lg leading-snug font-medium transition-colors group-hover/media:text-accent">{name}</h2>
          {location && location !== name ? <p className="mt-1 line-clamp-1 text-sm text-muted">{location}</p> : null}
          {showDescription ? <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{description}</p> : null}
          <div className="mt-3 flex flex-wrap gap-1.5">
            <CountChip count={photos} one="صورة واحدة" two="صورتان" many="صور" zero="بلا صورة" warn />
            <CountChip count={project.projectProducts.length} one="منتج واحد" two="منتجان" many="منتجات" zero="بلا منتجات" />
            <CountChip count={project.projectSolutions.length} one="حل واحد" two="حلان" many="حلول" zero="بلا حلول" />
          </div>
          <p className="mt-3 truncate font-latin text-xs text-taupe">{project.slug}</p>
        </div>
      </Link>
      <div className="flex min-h-12 items-center justify-between gap-3 border-t border-border px-4">
        <time dateTime={toIso(project.updatedAt)} className="text-xs text-taupe">
          حُدّث {formatWhen(project.updatedAt)}
        </time>
        {project.published ? (
          <Link
            href={`/projects/${project.slug}`}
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

function CountChip({
  count,
  one,
  two,
  many,
  zero,
  warn = false,
}: {
  count: number;
  one: string;
  two: string;
  many: string;
  zero: string;
  warn?: boolean;
}) {
  const alert = warn && count === 0;
  let label: ReactNode = zero;
  if (count === 1) label = one;
  else if (count === 2) label = two;
  else if (count > 2) {
    label = (
      <>
        <span className="font-latin">{count}</span> {many}
      </>
    );
  }

  return (
    <span className={cn("rounded-full px-2.5 py-0.5 text-xs", alert ? "bg-[#efe2cc] text-warning" : "bg-background text-muted")}>
      {label}
    </span>
  );
}

function FilterChip({ href, current, children }: { href: string; current: boolean; children: ReactNode }) {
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

function ProjectsFallback() {
  return (
    <div className="mx-auto max-w-6xl" aria-busy="true">
      <h1 className="text-3xl font-medium md:text-4xl">المشاريع</h1>
      <p className="mt-3 text-sm text-muted">جارٍ تحميل المشاريع…</p>
    </div>
  );
}

type ProjectRow = Awaited<ReturnType<typeof listProjectsAdmin>>[number];

type Filters = {
  status?: "published" | "draft";
  missingPhotos: boolean;
  type?: string;
  q?: string;
};

function readFilters(params: ProjectSearch): Filters {
  return {
    status: params.status === "published" || params.status === "draft" ? params.status : undefined,
    missingPhotos: params.photos === "0",
    type: params.type?.trim() || undefined,
    q: params.q?.trim() || undefined,
  };
}

function archiveHref(filters: Partial<Filters>) {
  const query = new URLSearchParams();
  if (filters.status) query.set("status", filters.status);
  if (filters.missingPhotos) query.set("photos", "0");
  if (filters.type) query.set("type", filters.type);
  if (filters.q) query.set("q", filters.q);
  const value = query.toString();
  return value ? `/admin/projects?${value}` : "/admin/projects";
}

function typeOptions(projects: ProjectRow[]) {
  const types = new Set<string>();
  for (const project of projects) {
    const type = ar(project.projectType);
    if (type) types.add(type);
  }
  return [...types].sort((a, b) => a.localeCompare(b, "ar"));
}

function matches(project: ProjectRow, filters: Filters) {
  if (filters.status === "published" && !project.published) return false;
  if (filters.status === "draft" && project.published) return false;
  if (filters.missingPhotos && coverOf(project)) return false;
  if (filters.type && ar(project.projectType) !== filters.type) return false;
  if (!filters.q) return true;
  const needle = filters.q.toLocaleLowerCase("ar");
  const haystack = [ar(project.name), ar(project.location), ar(project.projectType), ar(project.description), project.slug]
    .join(" ")
    .toLocaleLowerCase("ar");
  return haystack.includes(needle);
}

function coverOf(project: ProjectRow) {
  return firstImage(project.images);
}

function resultLabel(count: number, filtered: boolean) {
  if (count === 0) return filtered ? "لا توجد مشاريع مطابقة" : "لا توجد مشاريع";
  if (count === 1) return filtered ? "مشروع واحد مطابق" : "مشروع واحد في اللوحة";
  if (count === 2) return filtered ? "مشروعان مطابقان" : "مشروعان في اللوحة";
  const noun = count <= 10 ? "مشاريع" : "مشروعًا";
  const place = filtered ? (count <= 10 ? "مطابقة" : "مطابقًا") : "في اللوحة";
  return (
    <>
      <span className="font-latin text-charcoal">{count}</span> {noun} {place}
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
