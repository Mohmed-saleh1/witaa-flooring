import Link from "next/link";
import { sceneAlt, scenePhotos } from "@/content/photos";
import { b2b, brand, faq, story } from "@/content/site";
import { ar } from "@/lib/text";
import type { PublicCategory, PublicProduct, PublicProject, PublicSettings, PublicSolution } from "@/lib/types";
import { CategoryCard, ProductCard, ProjectCard, SolutionCard } from "@/components/catalog/cards";
import { Button } from "@/components/ui/button";
import { Container, SectionLabel } from "@/components/ui/container";
import { MaterialFrame } from "@/components/ui/media";

export function HomePage({
  categories,
  solutions,
  featured,
  projects,
  settings,
}: {
  categories: PublicCategory[];
  solutions: PublicSolution[];
  featured: PublicProduct | null;
  projects: PublicProject[];
  settings: PublicSettings;
}) {
  const highlightedSolutions = solutions.slice(0, 6);

  return (
    <>
      <section className="grid min-h-[88vh] lg:grid-cols-2">
        <div className="flex flex-col justify-end px-5 py-16 md:px-12 md:py-24">
          <SectionLabel>{brand.descriptor}</SectionLabel>
          <h1 className="max-w-xl text-4xl font-medium leading-[1.25] md:text-6xl">{brand.heroTitle}</h1>
          <p className="prose-measure mt-6 text-lg text-muted">{brand.heroBody}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/solutions">اكتشف الحلول</Button>
            <Button href="/products" variant="outline">
              استكشف المنتجات
            </Button>
          </div>
        </div>
        <MaterialFrame
          slug="hero"
          label={brand.slogan}
          image={scenePhotos.hero}
          alt={sceneAlt.hero}
          priority
          className="min-h-[52vh] lg:min-h-full"
        />
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <SectionLabel>المواد</SectionLabel>
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-3xl font-medium md:text-4xl">ما الذي نختاره للأرض</h2>
            <Link href="/products" className="hidden text-sm text-accent sm:inline">
              كل المنتجات
            </Link>
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 md:py-28">
        <Container>
          <SectionLabel>المساحات</SectionLabel>
          <h2 className="max-w-2xl text-3xl font-medium md:text-4xl">أيًا كان المكان، هناك أرضية تناسبه</h2>
          <div className="mt-8">
            {highlightedSolutions.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </div>
          <Button href="/solutions" variant="outline" className="mt-8">
            كل الحلول
          </Button>
        </Container>
      </section>

      {featured ? (
        <section className="py-20 md:py-28">
          <Container className="grid items-center gap-10 lg:grid-cols-2">
            <MaterialFrame
              slug={featured.slug}
              label={ar(featured.category.name)}
              image={featured.images[0]?.src}
              alt={ar(featured.name)}
              className="min-h-[28rem] rounded-lg"
            />
            <div>
              <SectionLabel>مادة مختارة</SectionLabel>
              <h2 className="text-3xl font-medium md:text-5xl">{ar(featured.name)}</h2>
              <p className="mt-6 text-lg text-muted">{ar(featured.description)}</p>
              <Button href={`/products/${featured.slug}`} className="mt-8">
                اقرأ عن المادة
              </Button>
            </div>
          </Container>
        </section>
      ) : null}

      <section className="bg-charcoal py-20 text-ivory md:py-28">
        <Container>
          <SectionLabel>
            <span className="text-taupe">{brand.slogan}</span>
          </SectionLabel>
          <h2 className="max-w-3xl text-3xl font-medium leading-snug md:text-5xl">{story.title}</h2>
          <p className="mt-6 max-w-2xl text-lg text-ivory/80">{story.body}</p>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {story.points.map((point) => (
              <div key={point.title}>
                <h3 className="text-xl">{point.title}</h3>
                <p className="mt-3 text-sm text-ivory/70">{point.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          {projects.length ? (
            <>
              <SectionLabel>المشاريع</SectionLabel>
              <h2 className="text-3xl font-medium md:text-4xl">أماكن اكتملت</h2>
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                {projects.slice(0, 4).map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </>
          ) : (
            <>
              <SectionLabel>تطبيقات وحلول</SectionLabel>
              <h2 className="max-w-2xl text-3xl font-medium md:text-4xl">المساحات التي نجهّز لها الأرضية</h2>
              <p className="mt-4 max-w-2xl text-muted">
                لا نعرض مشاريع قبل تنفيذها. هذه التطبيقات هي المساحات التي تُختار لها المواد، ويمكن ربط كل حل بالمنتجات المناسبة.
              </p>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {solutions.slice(0, 6).map((solution) => (
                  <Link key={solution.id} href={`/solutions/${solution.slug}`} className="block rounded-lg bg-surface p-6 hover:bg-[#f3efe6]">
                    <h3 className="text-xl font-medium">{ar(solution.name)}</h3>
                    <p className="mt-3 text-sm text-muted">{ar(solution.description)}</p>
                  </Link>
                ))}
              </div>
            </>
          )}
        </Container>
      </section>

      <section className="bg-surface py-20 md:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <SectionLabel>للمهنيين</SectionLabel>
            <h2 className="text-3xl font-medium md:text-5xl">{b2b.title}</h2>
            <p className="mt-6 max-w-xl text-lg text-muted">{b2b.body}</p>
          </div>
          <div className="flex flex-col gap-3">
            <Button href="/contact?intent=quote" variant="accent">
              اطلب عرض سعر
            </Button>
            <Button href="/contact?intent=consult" variant="outline">
              تواصل مع مستشار
            </Button>
            <Button href="/contact?intent=sample" variant="ghost">
              اطلب عينة
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container className="max-w-3xl">
          <SectionLabel>أسئلة قصيرة</SectionLabel>
          <h2 className="text-3xl font-medium">قبل أن تقرر</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {faq.map((item) => (
              <details key={item.question} className="group py-4">
                <summary className="cursor-pointer list-none text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {item.question}
                </summary>
                <p className="mt-3 text-muted">{item.answer}</p>
              </details>
            ))}
            <details className="group py-4">
              <summary className="cursor-pointer list-none text-lg font-medium [&::-webkit-details-marker]:hidden">
                ما المناطق التي يتم التوصيل إليها؟
              </summary>
              <p className="mt-3 text-muted">{ar(settings.deliveryNote)}</p>
            </details>
          </div>
        </Container>
      </section>
    </>
  );
}

export function ProductGrid({ products }: { products: PublicProduct[] }) {
  if (!products.length) return null;
  return (
    <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
