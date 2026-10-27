import Link from "next/link";
import { sceneAlt, scenePhotos } from "@/content/photos";
import { siteUrl, whatsappHref } from "@/lib/format";
import { ar } from "@/lib/text";
import type { PublicProduct, PublicSettings, PublicSolution } from "@/lib/types";
import { EmptyState, ProductCard } from "@/components/catalog/cards";
import { Gallery } from "@/components/catalog/gallery";
import { InquiryForm } from "@/components/catalog/inquiry-form";
import { Button } from "@/components/ui/button";
import { Container, SectionLabel } from "@/components/ui/container";
import { FrameImage, MaterialFrame } from "@/components/ui/media";

export function SolutionView({
  solution,
  products,
  others,
  settings,
}: {
  solution: PublicSolution;
  products: PublicProduct[];
  others: PublicSolution[];
  settings: PublicSettings;
}) {
  const name = ar(solution.name);
  const image = solution.images[0]?.src || scenePhotos[solution.slug];
  const alt = ar(solution.images[0]?.alt, sceneAlt[solution.slug] || name);
  const quoteHref = `/contact?intent=quote&solution=${solution.slug}`;
  const whatsapp = whatsappHref(settings.whatsappNumber, [
    "مرحبًا وِطاء،",
    `أرغب بالحديث عن حلول ${name}`,
    `${siteUrl()}/solutions/${solution.slug}`,
  ]);

  return (
    <article>
      <header className="relative min-h-[78vh] bg-charcoal text-ivory">
        {image ? <FrameImage src={image} alt={alt} priority sizes="100vw" /> : null}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/25" />
        <Container className="relative z-10 flex min-h-[78vh] flex-col justify-end py-12 md:py-16">
          <nav aria-label="مسار الصفحة" className="mb-8 text-sm text-ivory/75">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/">الرئيسية</Link>
              </li>
              <li aria-hidden>‹</li>
              <li>
                <Link href="/solutions">الحلول</Link>
              </li>
              <li aria-hidden>‹</li>
              <li className="text-ivory">{name}</li>
            </ol>
          </nav>
          <p className="text-sm text-ivory/80">حلول {name}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-medium leading-tight md:text-6xl">{name}</h1>
          <p className="mt-5 max-w-2xl text-lg text-ivory/85">{ar(solution.description)}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={quoteHref} variant="accent">
              اطلب عرض سعر
            </Button>
            {whatsapp ? (
              <Button href={whatsapp} variant="inverse">
                تحدث مع مستشار
              </Button>
            ) : (
              <Button href={`/contact?intent=consult&solution=${solution.slug}`} variant="inverse">
                تحدث مع مستشار
              </Button>
            )}
          </div>
        </Container>
      </header>

      {solution.images.length > 1 ? (
        <section className="py-12 md:py-16">
          <Container>
            <SectionLabel>الصور</SectionLabel>
            <h2 className="text-3xl font-medium">من صور المادة</h2>
            <div className="mt-8">
              <Gallery images={solution.images} name={name} slug={solution.slug} />
            </div>
          </Container>
        </section>
      ) : null}

      {solution.requirements.length ? (
        <section className="py-20 md:py-28">
          <Container className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <SectionLabel>الاحتياج</SectionLabel>
              <h2 className="text-3xl font-medium md:text-4xl">ما الذي تحتاجه هذه المساحة</h2>
              <p className="mt-4 text-muted">
                الاختيار يبدأ من طريقة استخدام {name}، ثم ننتقل إلى المادة التي تحقق ذلك.
              </p>
            </div>
            <ol className="divide-y divide-border border-y border-border">
              {solution.requirements.map((requirement, index) => (
                <li key={ar(requirement.title)} className="grid gap-3 py-6 sm:grid-cols-[4rem_1fr]">
                  <span className="font-latin text-sm text-accent">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-xl font-medium">{ar(requirement.title)}</h3>
                    <p className="mt-2 text-muted">{ar(requirement.body)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      ) : null}

      <section className="bg-surface py-20 md:py-28">
        <Container>
          <SectionLabel>المواد</SectionLabel>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-medium md:text-4xl">المنتجات المناسبة</h2>
            <Link href="/products" className="text-sm text-accent">
              كل المنتجات
            </Link>
          </div>
          <p className="mt-4 max-w-2xl text-muted">
            هذه المواد مرتبطة بحلول {name}. يمكن أن تظهر المادة نفسها في مساحات أخرى إذا كان أداؤها يناسبها.
          </p>
          {products.length ? (
            <div className="mt-12 grid gap-10 md:grid-cols-2">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-12">
              <EmptyState
                title="لم تُربط مواد بهذا الحل بعد"
                body="صف المساحة والكمية، ونعود إليك بالمواد التي تناسب الاستخدام حتى تُضاف إلى هذه الصفحة."
                href={quoteHref}
                action="اطلب عرض سعر"
              />
            </div>
          )}
        </Container>
      </section>

      <section className="bg-charcoal py-20 text-ivory md:py-28">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionLabel>
              <span className="text-taupe">الخطوة التالية</span>
            </SectionLabel>
            <h2 className="text-3xl font-medium md:text-4xl">لنبدأ من مساحتك</h2>
            <p className="mt-4 text-ivory/75">
              أرسل تفاصيل {name}: المساحة، والمدينة، وأي شرط فني. أو انتقل إلى واتساب بنفس السياق.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              {whatsapp ? (
                <Button href={whatsapp} variant="inverse">
                  تحدث مع مستشار
                </Button>
              ) : null}
              <Link
                href={`/contact?intent=sample&solution=${solution.slug}`}
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-ivory/40 px-5 text-sm text-ivory"
              >
                اطلب عينة
              </Link>
            </div>
          </div>
          <InquiryForm
            intent="quote"
            solutionId={solution.id}
            title="أرسل تفاصيل المشروع"
            intro={`الطلب سيصل مرتبطًا بحلول ${name}. لا يتم الدفع داخل الموقع.`}
          />
        </Container>
      </section>

      {others.length ? (
        <section className="py-20 md:py-24">
          <Container>
            <SectionLabel>مساحات أخرى</SectionLabel>
            <h2 className="text-3xl font-medium">حلول قريبة</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {others.slice(0, 3).map((item) => (
                <Link key={item.id} href={`/solutions/${item.slug}`} className="group block">
                  <MaterialFrame
                    slug={item.slug}
                    label={ar(item.name)}
                    image={item.images[0]?.src}
                    alt={ar(item.images[0]?.alt, ar(item.name))}
                    className="min-h-52 rounded-lg"
                  />
                  <h3 className="mt-4 text-xl font-medium group-hover:text-accent">{ar(item.name)}</h3>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </article>
  );
}
