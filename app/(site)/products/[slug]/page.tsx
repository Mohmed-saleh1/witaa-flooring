import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EmptyState, ProductCard } from "@/components/catalog/cards";
import { DetailFacts, DetailHero, Eyebrow } from "@/components/catalog/detail";
import { Gallery } from "@/components/catalog/gallery";
import { ProductView } from "@/components/catalog/product-view";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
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
  const cover = images[0];
  const name = ar(category.name);

  return (
    <article>
      <DetailHero
        image={cover?.src || category.image}
        alt={ar(cover?.alt, name)}
        slug={category.slug}
        crumbs={[
          { href: "/", label: "الرئيسية" },
          { href: "/products", label: "المنتجات" },
          { label: name },
        ]}
        kicker="مادة"
        title={name}
        lede={ar(category.description)}
        actions={
          <Button href="/contact?intent=quote" variant="accent">
            اطلب عرض سعر
          </Button>
        }
      />
      <DetailFacts
        items={[
          { label: "المواد", value: products.length ? String(products.length) : "قيد التجهيز" },
          { label: "الطلب", value: "عينة أو عرض سعر" },
        ]}
      />
      {images.length > 1 ? (
        <Container className="py-14 md:py-20">
          <Reveal>
            <Eyebrow>الصور</Eyebrow>
            <h2 className="text-3xl font-medium">من صور المادة</h2>
            <div className="mt-8">
              <Gallery images={images} name={name} slug={category.slug} controls frameClassName="min-h-[22rem] md:min-h-[34rem]" />
            </div>
          </Reveal>
        </Container>
      ) : null}
      <Container className={images.length > 1 ? "pb-14 md:pb-20" : "py-14 md:py-20"}>
        {products.length ? (
          <>
            <Reveal>
              <Eyebrow>المواد</Eyebrow>
              <h2 className="text-3xl font-medium">المتاح من {name}</h2>
            </Reveal>
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              {products.map((item, index) => (
                <Reveal key={item.id} delayMs={(index % 2) * 90}>
                  <ProductCard product={item} />
                </Reveal>
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            title="مواد هذا التصنيف قيد التجهيز"
            body="يمكن وصف المساحة وطلب عرض سعر أو عينة، ويضيف الفريق المادة عند اعتمادها."
            href="/contact?intent=quote"
            action="اطلب عرض سعر"
          />
        )}
      </Container>
    </article>
  );
}
