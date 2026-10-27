import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/catalog/cards";
import { Gallery } from "@/components/catalog/gallery";
import { Container } from "@/components/ui/container";
import { getPublishedProject } from "@/lib/queries";
import { ar } from "@/lib/text";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProject(slug);
  if (!project) return { title: "غير موجود" };
  return { title: ar(project.name), description: ar(project.description) };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getPublishedProject(slug);
  if (!project) notFound();

  return (
    <Container className="py-14 md:py-20">
      <Breadcrumbs
        items={[
          { href: "/", label: "الرئيسية" },
          { href: "/projects", label: "المشاريع" },
          { label: ar(project.name) },
        ]}
      />
      <p className="text-sm text-muted">
        {ar(project.projectType)} · {ar(project.location)}
      </p>
      <h1 className="mt-2 text-4xl font-medium md:text-5xl">{ar(project.name)}</h1>
      <div className="mt-8">
        <Gallery images={project.images} name={ar(project.name)} slug={project.slug} />
      </div>
      <p className="mt-8 max-w-2xl text-lg">{ar(project.description)}</p>
      {project.solutions.length ? (
        <section className="mt-10">
          <h2 className="text-xl font-medium">الحلول</h2>
          <ul className="mt-3 flex flex-wrap gap-3">
            {project.solutions.map((solution) => (
              <li key={solution.id}>
                <Link href={`/solutions/${solution.slug}`} className="text-accent">
                  {ar(solution.name)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {project.products.length ? (
        <section className="mt-8">
          <h2 className="text-xl font-medium">المواد</h2>
          <ul className="mt-3 flex flex-wrap gap-3">
            {project.products.map((product) => (
              <li key={product.id}>
                <Link href={`/products/${product.slug}`} className="text-accent">
                  {ar(product.name)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </Container>
  );
}
