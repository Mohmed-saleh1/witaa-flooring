import Link from "next/link";
import { sceneAlt, scenePhotos } from "@/content/photos";
import { siteUrl, whatsappHref } from "@/lib/format";
import { ar } from "@/lib/text";
import type { PublicProduct, PublicSettings, PublicSolution } from "@/lib/types";
import { EmptyState, ProductCard } from "@/components/catalog/cards";
import { DetailBand, DetailCta, DetailFacts, DetailHero, Eyebrow, ResourceCard } from "@/components/catalog/detail";
import { Gallery } from "@/components/catalog/gallery";
import { InquiryForm } from "@/components/catalog/inquiry-form";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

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
  const sampleHref = `/contact?intent=sample&solution=${solution.slug}`;
  const consultHref = `/contact?intent=consult&solution=${solution.slug}`;
  const whatsapp = whatsappHref(settings.whatsappNumber, [
    "مرحبًا وِطاء،",
    `أرغب بالحديث عن حلول ${name}`,
    `${siteUrl()}/solutions/${solution.slug}`,
  ]);

  return (
    <article>
      <DetailHero
        image={image}
        alt={alt}
        slug={solution.slug}
        crumbs={[
          { href: "/", label: "الرئيسية" },
          { href: "/solutions", label: "الحلول" },
          { label: name },
        ]}
        kicker={`حلول ${name}`}
        title={name}
        lede={ar(solution.description)}
        actions={
          <>
            <Button href={quoteHref} variant="accent">
              اطلب عرض سعر
            </Button>
            <Button href={whatsapp ?? consultHref} variant="inverse">
              تحدث مع مستشار
            </Button>
          </>
        }
      />
      <DetailFacts
        items={[
          {
            label: "ما يُراعى",
            value: solution.requirements.length ? (
              <span className="font-latin">{solution.requirements.length}</span>
            ) : (
              "يُحدَّد مع المشروع"
            ),
          },
          {
            label: "المواد المرتبطة",
            value: products.length ? <span className="font-latin">{products.length}</span> : "تُقترح مع الطلب",
          },
        ]}
      />

      {solution.images.length > 1 ? (
        <Container className="py-14 md:py-20">
          <Reveal>
            <Eyebrow>الصور</Eyebrow>
            <h2 className="text-3xl font-medium">من صور المساحة</h2>
            <div className="mt-8">
            <Gallery
              images={solution.images}
              name={name}
              slug={solution.slug}
              controls
              frameClassName="min-h-[22rem] md:min-h-[34rem]"
            />
            </div>
          </Reveal>
        </Container>
      ) : null}

      {solution.requirements.length ? (
        <section className="border-t border-border py-16 md:py-24">
          <Container className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <Reveal className="lg:sticky lg:top-28">
            <div>
              <Eyebrow>الاحتياج</Eyebrow>
              <h2 className="text-3xl font-medium md:text-4xl">ما الذي تحتاجه هذه المساحة</h2>
              <p className="mt-4 text-muted">الاختيار يبدأ من طريقة استخدام {name}، ثم ننتقل إلى المادة التي تحقق ذلك.</p>
            </div>
            </Reveal>
            <ol className="divide-y divide-border border-y border-border">
              {solution.requirements.map((requirement, index) => (
                <li key={ar(requirement.title)} className="solution-row py-6">
                  <Reveal delayMs={index * 70} variant="in" className="grid gap-3 sm:grid-cols-[4rem_1fr]">
                    <span className="font-latin text-sm text-accent">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-xl font-medium">{ar(requirement.title)}</h3>
                      <p className="mt-2 leading-relaxed text-muted">{ar(requirement.body)}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      ) : null}

      <DetailBand eyebrow="المواد" title="المنتجات المناسبة" href="/products" action="كل المنتجات" surface>
        <p className="max-w-2xl text-muted">
          هذه المواد مرتبطة بحلول {name}. يمكن أن تظهر المادة نفسها في مساحات أخرى إذا كان أداؤها يناسبها.
        </p>
        {products.length ? (
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {products.map((product, index) => (
              <Reveal key={product.id} delayMs={(index % 2) * 90}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10">
            <EmptyState
              title="لم تُربط مواد بهذا الحل بعد"
              body="صف المساحة والكمية، ونعود إليك بالمواد التي تناسب الاستخدام حتى تُضاف إلى هذه الصفحة."
              href={quoteHref}
              action="اطلب عرض سعر"
            />
          </div>
        )}
      </DetailBand>

      <DetailCta
        kicker="الخطوة التالية"
        title="لنبدأ من مساحتك"
        body={`أرسل تفاصيل ${name}: المساحة، والمدينة، وأي شرط فني. أو انتقل إلى واتساب بنفس السياق.`}
        actions={
          <>
            {whatsapp ? (
              <Button href={whatsapp} variant="inverse">
                تحدث مع مستشار
              </Button>
            ) : null}
            <Link
              href={sampleHref}
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-ivory/40 px-5 text-sm text-ivory"
            >
              اطلب عينة
            </Link>
          </>
        }
      >
        <InquiryForm
          intent="quote"
          solutionId={solution.id}
          title="أرسل تفاصيل المشروع"
          intro={`الطلب سيصل مرتبطًا بحلول ${name}. لا يتم الدفع داخل الموقع.`}
          columns
          className="field-wells"
        />
      </DetailCta>

      {others.length ? (
        <DetailBand eyebrow="مساحات أخرى" title="حلول قريبة">
          <div className="grid gap-8 md:grid-cols-3">
            {others.slice(0, 3).map((item, index) => (
              <Reveal key={item.id} delayMs={index * 90}>
                <ResourceCard
                  href={`/solutions/${item.slug}`}
                  slug={item.slug}
                  image={item.images[0]?.src}
                  kicker="حل"
                  title={ar(item.name)}
                  body={ar(item.description)}
                />
              </Reveal>
            ))}
          </div>
        </DetailBand>
      ) : null}
    </article>
  );
}
