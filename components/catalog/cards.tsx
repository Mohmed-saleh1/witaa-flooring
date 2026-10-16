import Link from "next/link";
import { MaterialFrame } from "@/components/ui/media";
import { availabilityLabels } from "@/lib/labels";
import { formatSar } from "@/lib/format";
import { ar } from "@/lib/text";
import type { PublicCategory, PublicProduct, PublicProject, PublicSolution } from "@/lib/types";

export function CategoryCard({ category }: { category: PublicCategory }) {
  return (
    <Link href={`/products/${category.slug}`} className="group block">
      <MaterialFrame
        slug={category.slug}
        label={ar(category.name)}
        image={category.image}
        alt={ar(category.name)}
        className="min-h-72 rounded-lg transition-transform duration-200 group-hover:scale-[1.01]"
      />
      <h3 className="mt-4 text-xl font-medium">{ar(category.name)}</h3>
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
          className="min-h-64 rounded-lg transition-transform duration-200 group-hover:scale-[1.01]"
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

export function SolutionCard({ solution }: { solution: PublicSolution }) {
  return (
    <Link href={`/solutions/${solution.slug}`} className="group block border-t border-border py-8">
      <MaterialFrame
        slug={solution.slug}
        label={ar(solution.name)}
        image={solution.images[0]?.src}
        alt={ar(solution.images[0]?.alt, ar(solution.name))}
        className="mb-6 min-h-64 rounded-lg"
      />
      <div className="flex items-end justify-between gap-6">
        <div>
          <h3 className="text-2xl font-medium transition-colors group-hover:text-accent">{ar(solution.name)}</h3>
          <p className="mt-2 max-w-xl text-sm text-muted">{ar(solution.description)}</p>
        </div>
        <span className="shrink-0 text-sm text-accent">عرض الحل</span>
      </div>
    </Link>
  );
}

export function ProjectCard({ project }: { project: PublicProject }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <MaterialFrame
        slug={project.slug}
        label={ar(project.projectType)}
        image={project.images[0]?.src}
        alt={ar(project.name)}
        className="min-h-72 rounded-lg"
      />
      <h3 className="mt-4 text-xl font-medium group-hover:text-accent">{ar(project.name)}</h3>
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

export function Breadcrumbs({ items }: { items: Array<{ href?: string; label: string }> }) {
  return (
    <nav aria-label="مسار الصفحة" className="mb-8 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 ? (
              <span aria-hidden className="text-taupe">
                ‹
              </span>
            ) : null}
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span className="text-charcoal">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
