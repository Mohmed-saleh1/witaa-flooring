import Link from "next/link";
import { sceneAlt, sceneGalleries, scenePhotos } from "@/content/photos";
import { b2b, brand, faq, story } from "@/content/site";
import { ar } from "@/lib/text";
import type { PublicCategory, PublicProduct, PublicProject, PublicSettings, PublicSolution } from "@/lib/types";
import { CategoryCard, ProductCard, ProjectCard } from "@/components/catalog/cards";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MaterialFrame } from "@/components/ui/media";
import { cn } from "@/lib/cn";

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
  const [leadCategory, ...restCategories] = categories;
  const leadSolution = highlightedSolutions[0];
  const usedPhotos = new Set<string>();
  const photoFor = (slug: string, preferred?: string | null) => {
    const gallery = sceneGalleries[slug] ?? [];
    const options = [...new Set([preferred, ...gallery.map((image) => image.src)].filter((src): src is string => Boolean(src)))];
    const chosen = options.find((src) => !usedPhotos.has(src)) ?? options[0] ?? null;
    if (chosen) usedPhotos.add(chosen);
    return chosen;
  };
  const heroImage = photoFor("hero", scenePhotos.hero);
  const categoryImages = new Map(categories.map((category) => [category.id, photoFor(category.slug, category.image)]));
  const leadSolutionImage = leadSolution ? photoFor(leadSolution.slug, leadSolution.images[0]?.src) : null;
  const featuredImage = featured ? photoFor(featured.category.slug, featured.images[0]?.src) : null;
  const solutionImages = new Map(
    highlightedSolutions.map((solution) => [solution.id, photoFor(solution.slug, solution.images[0]?.src)]),
  );

  return (
    <>
      <section className="border-b border-border/80">
        <div className="grid lg:min-h-[calc(100svh-4.75rem)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div className="flex flex-col justify-center px-5 py-14 md:px-12 lg:py-16">
            <p className="flex items-center gap-3 text-sm text-accent">
              <span className="h-px w-10 bg-accent" aria-hidden />
              {brand.descriptor}
            </p>
            <h1 className="mt-5 max-w-xl text-4xl font-medium leading-[1.22] md:text-6xl xl:text-7xl">{brand.heroTitle}</h1>
            <p className="prose-measure mt-6 text-lg leading-relaxed text-muted">{brand.heroBody}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/solutions">اكتشف الحلول</Button>
              <Button href="/products" variant="outline">
                استكشف المنتجات
              </Button>
            </div>
            {categories.length ? (
              <nav aria-label="المواد" className="mt-12 border-t border-border pt-5">
                <p className="text-xs text-taupe">المواد</p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {categories.map((category) => (
                    <li key={category.id}>
                      <Link href={`/products/${category.slug}`} className="text-sm hover:text-accent">
                        {ar(category.name)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </div>
          <div className="p-3 sm:p-5 lg:py-6 lg:pe-6 lg:ps-2">
            <MaterialFrame
              slug="hero"
              label={brand.slogan}
              image={heroImage}
              alt={sceneAlt.hero}
              priority
              className="frame-zoom min-h-[58vh] rounded-lg shadow-[0_18px_40px_rgb(36_35_33/8%)] lg:min-h-[calc(100svh-7.75rem)]"
            />
          </div>
        </div>
      </section>

      {leadCategory ? (
        <section className="py-20 md:py-28">
          <Container>
            <SectionHeading label="المواد" title="ما الذي نختاره للأرض" href="/products" action="كل المنتجات" />
            <div className="mt-12">
              <CategoryCard category={leadCategory} image={categoryImages.get(leadCategory.id)} featured />
            </div>
            {restCategories.length ? (
              <div className="mt-10 grid gap-10 sm:grid-cols-2">
                {restCategories.map((category) => (
                  <CategoryCard key={category.id} category={category} image={categoryImages.get(category.id)} />
                ))}
              </div>
            ) : null}
          </Container>
        </section>
      ) : null}

      {leadSolution ? (
        <section className="bg-surface py-20 md:py-28">
          <Container>
            <SectionHeading label="المساحات" title="أيًا كان المكان، هناك أرضية تناسبه" href="/solutions" action="كل الحلول" />
            <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
              <div className="lg:sticky lg:top-24">
                <MaterialFrame
                  slug={leadSolution.slug}
                  label={ar(leadSolution.name)}
                  image={leadSolutionImage}
                  alt={ar(leadSolution.images[0]?.alt, ar(leadSolution.name))}
                  className="frame-zoom min-h-[22rem] rounded-lg shadow-[0_18px_40px_rgb(36_35_33/8%)] lg:min-h-[32rem]"
                />
              </div>
              <ol className="divide-y divide-border border-y border-border">
                {highlightedSolutions.map((solution, index) => (
                  <li key={solution.id}>
                    <Link
                      href={`/solutions/${solution.slug}`}
                      className="group grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-4 gap-y-2 py-5 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:items-center"
                    >
                      <span className="font-latin pt-1 text-sm text-taupe sm:pt-0">{String(index + 1).padStart(2, "0")}</span>
                      <span className="min-w-0">
                        <span className="block text-xl font-medium transition-colors group-hover:text-accent">{ar(solution.name)}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted">{ar(solution.description)}</span>
                      </span>
                      <span className="col-start-2 text-sm text-accent sm:col-start-auto">عرض الحل</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </section>
      ) : null}

      {featured ? (
        <section className="py-20 md:py-28">
          <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <MaterialFrame
              slug={featured.slug}
              label={ar(featured.category.name)}
              image={featuredImage}
              alt={ar(featured.name)}
              className="frame-zoom min-h-[28rem] rounded-lg shadow-[0_18px_40px_rgb(36_35_33/8%)]"
            />
            <div>
              <Eyebrow>مادة مختارة</Eyebrow>
              <h2 className="text-3xl font-medium leading-snug md:text-5xl">{ar(featured.name)}</h2>
              <p className="mt-3 text-sm text-taupe">{ar(featured.category.name)}</p>
              <p className="mt-6 text-lg leading-relaxed text-muted">{ar(featured.description)}</p>
              <Button href={`/products/${featured.slug}`} className="mt-8">
                اقرأ عن المادة
              </Button>
            </div>
          </Container>
        </section>
      ) : null}

      <section className="bg-charcoal py-20 text-ivory md:py-28">
        <Container>
          <Eyebrow onDark>{brand.slogan}</Eyebrow>
          <h2 className="max-w-3xl text-3xl font-medium leading-snug md:text-5xl">{story.title}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/80">{story.body}</p>
          <div className="mt-14 grid gap-px overflow-hidden rounded-lg bg-ivory/15 md:grid-cols-3">
            {story.points.map((point, index) => (
              <div key={point.title} className="bg-charcoal p-6 md:p-8">
                <p className="font-latin text-sm text-taupe">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-2xl font-medium">{point.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">{point.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          {projects.length ? (
            <>
              <SectionHeading label="المشاريع" title="أماكن اكتملت" href="/projects" action="كل المشاريع" />
              <div className="mt-12 grid gap-10 md:grid-cols-2">
                {projects.slice(0, 4).map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </>
          ) : (
            <>
              <Eyebrow>تطبيقات وحلول</Eyebrow>
              <h2 className="max-w-2xl text-3xl font-medium leading-snug md:text-5xl">المساحات التي نجهّز لها الأرضية</h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                لا نعرض مشاريع قبل تنفيذها. هذه التطبيقات هي المساحات التي تُختار لها المواد، ويمكن ربط كل حل بالمنتجات المناسبة.
              </p>
              {solutions.length ? (
                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {solutions.slice(0, 6).map((solution) => (
                    <Link key={solution.id} href={`/solutions/${solution.slug}`} className="group block">
                      <MaterialFrame
                        slug={solution.slug}
                        label={ar(solution.name)}
                        image={solutionImages.get(solution.id)}
                        alt={ar(solution.images[0]?.alt, ar(solution.name))}
                        className="frame-zoom min-h-52 rounded-lg shadow-[0_18px_40px_rgb(36_35_33/8%)]"
                      />
                      <h3 className="mt-4 text-xl font-medium transition-colors group-hover:text-accent">{ar(solution.name)}</h3>
                    </Link>
                  ))}
                </div>
              ) : (
                <Button href="/solutions" variant="outline" className="mt-8">
                  كل الحلول
                </Button>
              )}
            </>
          )}
        </Container>
      </section>

      <section className="bg-surface py-20 md:py-28">
        <Container>
          <div className="grid overflow-hidden rounded-lg border border-border bg-background lg:grid-cols-[1.25fr_0.75fr]">
            <div className="p-8 md:p-12">
              <Eyebrow>للمهنيين</Eyebrow>
              <h2 className="max-w-xl text-3xl font-medium leading-snug md:text-5xl">{b2b.title}</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{b2b.body}</p>
            </div>
            <div className="flex flex-col justify-center gap-3 border-t border-border p-8 md:p-12 lg:border-s lg:border-t-0">
              <Button href="/contact?intent=quote" variant="accent" className="w-full">
                اطلب عرض سعر
              </Button>
              <Button href="/contact?intent=consult" variant="outline" className="w-full">
                تواصل مع مستشار
              </Button>
              <Button href="/contact?intent=sample" variant="outline" className="w-full">
                اطلب عينة
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container className="max-w-3xl">
          <Eyebrow>أسئلة قصيرة</Eyebrow>
          <h2 className="text-3xl font-medium md:text-4xl">قبل أن تقرر</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {faq.map((item) => (
              <FaqItem key={item.question} question={item.question} answer={item.answer} />
            ))}
            <FaqItem question="ما المناطق التي يتم التوصيل إليها؟" answer={ar(settings.deliveryNote)} />
          </div>
        </Container>
      </section>
    </>
  );
}

function Eyebrow({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <p className={cn("mb-4 flex items-center gap-3 text-sm", onDark ? "text-taupe" : "text-accent")}>
      <span className={cn("h-px w-10", onDark ? "bg-taupe" : "bg-accent")} aria-hidden />
      {children}
    </p>
  );
}

function SectionHeading({ label, title, href, action }: { label: string; title: string; href: string; action: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <Eyebrow>{label}</Eyebrow>
        <h2 className="max-w-2xl text-3xl font-medium leading-snug md:text-5xl">{title}</h2>
      </div>
      <Link href={href} className="shrink-0 pb-1 text-sm text-accent">
        {action}
      </Link>
    </div>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
        {question}
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-lg leading-none text-taupe transition-transform duration-200 group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">{answer}</p>
    </details>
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
