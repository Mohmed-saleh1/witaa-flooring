import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, EmptyState, ProductCard } from "@/components/catalog/cards";
import { Gallery } from "@/components/catalog/gallery";
import { ProductView } from "@/components/catalog/product-view";
import { Container } from "@/components/ui/container";
import { MaterialFrame } from "@/components/ui/media";
import { sceneGalleries } from "@/content/photos";
import {
  getCategoryBySlug,
  getPublishedProduct,
  getPublishedProducts,
  getPublishedProjects,
  getSettings,
} from "@/lib/queries";
import { ar } from "@/lib/text";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getPublishedProduct(slug);
  if (product) {
    return { title: ar(product.name), description: ar(product.description) };
  }
  const category = await getCategoryBySlug(slug);
  if (category) {
    return { title: ar(category.name), description: ar(category.description) };
  }
  return { title: "غير موجود" };
}

export default async function ProductOrCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getPublishedProduct(slug);
  if (product) {
    const [settings, catalog, projects] = await Promise.all([
      getSettings(),
      getPublishedProducts(),
      getPublishedProjects(),
    ]);
    const sameCategory = catalog.filter(
      (item) => item.id !== product.id && item.category.slug === product.category.slug,
    );
    const related = (sameCategory.length ? sameCategory : catalog.filter((item) => item.id !== product.id)).slice(0, 3);
    return (
      <ProductView
        product={product}
        settings={settings}
        related={related}
        relatedLabel={sameCategory.length ? "من نفس التصنيف" : "مواد أخرى"}
        projects={projects.filter((project) => project.products.some((item) => item.id === product.id)).slice(0, 3)}
      />
    );
  }

  const category = await getCategoryBySlug(slug);
  if (!category) notFound();
  const products = (await getPublishedProducts()).filter((item) => item.category.slug === category.slug);
  const images = sceneGalleries[category.slug] ?? [];

  return (
    <Container className="py-14 md:py-20">
      <Breadcrumbs
        items={[
          { href: "/", label: "الرئيسية" },
          { href: "/products", label: "المنتجات" },
          { label: ar(category.name) },
        ]}
      />
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1fr]">
        <div>
          <h1 className="text-4xl font-medium md:text-5xl">{ar(category.name)}</h1>
          <p className="mt-4 text-lg text-muted">{ar(category.description)}</p>
        </div>
        {images.length ? (
          <Gallery images={images} name={ar(category.name)} slug={category.slug} />
        ) : (
          <MaterialFrame slug={category.slug} label={ar(category.name)} image={category.image} className="min-h-64 rounded-lg" />
        )}
      </div>
      {products.length ? (
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      ) : (
        <div className="mt-14">
          <EmptyState
            title="مواد هذا التصنيف قيد التجهيز"
            body="يمكن وصف المساحة وطلب عرض سعر أو عينة، ويضيف الفريق المادة عند اعتمادها."
            href={`/contact?intent=quote`}
            action="اطلب عرض سعر"
          />
        </div>
      )}
    </Container>
  );
}
