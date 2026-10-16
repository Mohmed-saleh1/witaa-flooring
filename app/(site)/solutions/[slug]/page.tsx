import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, EmptyState, ProductCard } from "@/components/catalog/cards";
import { InquiryForm } from "@/components/catalog/inquiry-form";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteUrl, whatsappHref } from "@/lib/format";
import { getPublishedProducts, getSettings, getSolutionBySlug } from "@/lib/queries";
import { ar } from "@/lib/text";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const solution = await getSolutionBySlug(slug);
  if (!solution) return { title: "غير موجود" };
  return { title: ar(solution.name), description: ar(solution.description) };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = await getSolutionBySlug(slug);
  if (!solution) notFound();
  const [products, settings] = await Promise.all([getPublishedProducts(), getSettings()]);
  const related = products.filter((product) => product.solutions.some((item) => item.id === solution.id));
  const whatsapp = whatsappHref(settings.whatsappNumber, [
    "مرحبًا وِطاء،",
    `أرغب بالحديث عن حلول ${ar(solution.name)}`,
    `${siteUrl()}/solutions/${solution.slug}`,
  ]);

  return (
    <Container className="py-14 md:py-20">
      <Breadcrumbs
        items={[
          { href: "/", label: "الرئيسية" },
          { href: "/solutions", label: "الحلول" },
          { label: ar(solution.name) },
        ]}
      />
      <p className="text-sm text-muted">حلول {ar(solution.name)}</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-medium md:text-5xl">{ar(solution.name)}</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">{ar(solution.description)}</p>
      {solution.requirements.length ? (
        <section className="mt-12">
          <h2 className="text-2xl font-medium">ما الذي تحتاجه هذه المساحة</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {solution.requirements.map((requirement) => (
              <article key={ar(requirement.title)} className="border-t border-charcoal pt-4">
                <h3 className="text-lg font-medium">{ar(requirement.title)}</h3>
                <p className="mt-2 text-sm text-muted">{ar(requirement.body)}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}
      <section className="mt-16">
        <h2 className="text-2xl font-medium">المنتجات المناسبة</h2>
        {related.length ? (
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {related.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-8">
            <EmptyState
              title="لم تُربط مواد بهذا الحل بعد"
              body="يمكن وصف المشروع الآن، ويربط الفريق المواد المناسبة عند إضافتها."
              href={`/contact?intent=quote&solution=${solution.slug}`}
              action="اطلب عرض سعر"
            />
          </div>
        )}
      </section>
      <section className="mt-16 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-lg bg-charcoal p-6 text-ivory">
          <h2 className="text-2xl font-medium">لنبدأ من مساحتك</h2>
          <p className="mt-3 text-sm text-ivory/75">اطلب عرض سعر أو تحدث مع مستشار حول متطلبات {ar(solution.name)}.</p>
          <div className="mt-6 flex flex-col gap-3">
            {whatsapp ? (
              <Button href={whatsapp} variant="inverse">
                تحدث مع مستشار
              </Button>
            ) : null}
            <Button href="/contact?intent=quote" variant="accent">
              اطلب عرض سعر
            </Button>
          </div>
        </div>
        <InquiryForm intent="quote" solutionId={solution.id} title="أرسل تفاصيل المشروع" />
      </section>
    </Container>
  );
}
