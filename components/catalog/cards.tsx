import Link from "next/link";
import { MaterialFrame } from "@/components/ui/media";
import { availabilityLabels } from "@/lib/labels";
import { cn } from "@/lib/cn";
import { formatSar } from "@/lib/format";
import { firstImage } from "@/lib/media";
import { ar } from "@/lib/text";
import type { PublicCategory, PublicProduct, PublicProject, PublicSolution } from "@/lib/types";

export function CategoryCard({
  category,
  featured = false,
  image,
}: {
  category: PublicCategory;
  featured?: boolean;
  image?: string | null;
}) {
  const photo = image === undefined ? category.image : image;
  if (featured) {
    return (
      <Link href={`/products/${category.slug}`} className="group grid overflow-hidden rounded-lg border border-border bg-surface md:grid-cols-2">
        <MaterialFrame
          slug={category.slug}
          label={ar(category.name)}
          image={photo}
          alt={ar(category.name)}
          className="card-lift frame-zoom h-full min-h-80 rounded-none"
        />
        <div className="flex flex-col justify-end p-7 md:justify-center md:p-10">
          <p className="text-sm text-accent">مادة</p>
          <h3 className="mt-3 text-3xl font-medium transition-colors group-hover:text-accent">{ar(category.name)}</h3>
          <p className="mt-4 max-w-md text-muted">{ar(category.description)}</p>
          <span className="mt-6 text-sm text-accent">عرض المادة</span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/products/${category.slug}`} className="group block">
      <MaterialFrame
        slug={category.slug}
        label={ar(category.name)}
        image={photo}
        alt={ar(category.name)}
        className="card-lift frame-zoom min-h-72 rounded-lg shadow-[0_18px_40px_rgb(36_35_33/8%)]"
      />
      <h3 className="mt-4 text-xl font-medium transition-colors group-hover:text-accent">{ar(category.name)}</h3>
      <p className="mt-2 text-sm text-muted">{ar(category.description)}</p>
    </Link>
  );
}

export function ProductCard({ product }: { product: PublicProduct }) {
  const price = formatSar(product.priceSar);
  return (
    <article className="flex flex-col">
      <Link href={`/products/${product.slug}`} className="group block">
        <MaterialFrame
          slug={product.slug}
          label={ar(product.category.name)}
          image={product.images[0]?.src}
          alt={ar(product.images[0]?.alt, ar(product.name))}
          className="card-lift frame-zoom min-h-64 rounded-lg"
        />
        <h3 className="mt-4 text-xl font-medium">{ar(product.name)}</h3>
      </Link>
      <p className="mt-2 text-sm text-muted">{ar(product.description)}</p>
      <p className="mt-3 text-sm">
        {availabilityLabels[product.availability]}
        {price ? <span className="font-latin mr-3">{price}</span> : null}
      </p>
    </article>
  );
}

export function SolutionCard({
  solution,
  index = 0,
  featured = false,
}: {
  solution: PublicSolution;
  index?: number;
  featured?: boolean;
}) {
  const number = String(index + 1).padStart(2, "0");
  const needs = solution.requirements
    .slice(0, featured ? 3 : 2)
    .map((item) => ar(item.title))
    .join(" · ");

  if (featured) {
    return (
      <Link
        id={solution.slug}
        href={`/solutions/${solution.slug}`}
        className="group grid scroll-mt-24 border-y border-border lg:grid-cols-2"
      >
        <MaterialFrame
          slug={solution.slug}
          label={ar(solution.name)}
          image={solution.images[0]?.src}
          alt={ar(solution.images[0]?.alt, ar(solution.name))}
          priority
          className="card-lift frame-zoom min-h-[24rem] rounded-none lg:min-h-[38rem]"
        />
        <div className="flex flex-col justify-end px-5 py-12 md:px-12 lg:py-16">
          <p className="font-latin text-sm text-accent">{number}</p>
          <h2 className="mt-3 text-4xl font-medium transition-colors group-hover:text-accent">{ar(solution.name)}</h2>
          <p className="mt-4 max-w-md text-lg text-muted">{ar(solution.description)}</p>
          {needs ? <p className="mt-6 max-w-md text-sm text-charcoal">{needs}</p> : null}
          <span className="mt-8 text-sm text-accent">عرض الحل</span>
        </div>
      </Link>
    );
  }

  return (
    <Link id={solution.slug} href={`/solutions/${solution.slug}`} className="group block scroll-mt-24">
      <MaterialFrame
        slug={solution.slug}
        label={ar(solution.name)}
        image={solution.images[0]?.src}
        alt={ar(solution.images[0]?.alt, ar(solution.name))}
        className="card-lift frame-zoom min-h-64 rounded-lg shadow-[0_18px_40px_rgb(36_35_33/8%)]"
      />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-2xl font-medium transition-colors group-hover:text-accent">{ar(solution.name)}</h3>
        <span className="font-latin text-sm text-taupe">{number}</span>
      </div>
      <p className="mt-2 text-sm text-muted">{ar(solution.description)}</p>
      {needs ? <p className="mt-3 text-sm">{needs}</p> : null}
    </Link>
  );
}

export function ProjectCard({ project }: { project: PublicProject }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <MaterialFrame
        slug={project.slug}
        label={ar(project.projectType)}
        image={firstImage(project.images)?.src}
        alt={ar(project.name)}
        className="card-lift frame-zoom min-h-72 rounded-lg shadow-[0_18px_40px_rgb(36_35_33/8%)]"
      />
      <h3 className="mt-4 text-xl font-medium transition-colors group-hover:text-accent">{ar(project.name)}</h3>
      <p className="mt-1 text-sm text-muted">{ar(project.location)}</p>
    </Link>
  );
}

export function EmptyState({ title, body, href, action }: { title: string; body: string; href: string; action: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface px-6 py-12">
      <h2 className="text-2xl font-medium">{title}</h2>
      <p className="mt-3 max-w-xl text-muted">{body}</p>
      <Link href={href} className="mt-6 inline-flex min-h-12 items-center text-accent">
        {action}
      </Link>
    </div>
  );
}

export function Breadcrumbs({
  items,
  tone = "default",
}: {
  items: Array<{ href?: string; label: string }>;
  tone?: "default" | "inverse";
}) {
  const inverse = tone === "inverse";
  return (
    <nav aria-label="مسار الصفحة" className={cn("mb-8 text-sm", inverse ? "text-ivory/75" : "text-muted")}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 ? (
              <span aria-hidden className={inverse ? "text-ivory/40" : "text-taupe"}>
                ‹
              </span>
            ) : null}
            {item.href ? (
              <Link href={item.href} className={inverse ? "hover:text-ivory" : undefined}>
                {item.label}
              </Link>
            ) : (
              <span className={inverse ? "text-ivory" : "text-charcoal"}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
