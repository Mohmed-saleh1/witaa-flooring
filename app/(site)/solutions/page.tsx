import type { Metadata } from "next";
import Link from "next/link";
import { SolutionCard } from "@/components/catalog/cards";
import { Button } from "@/components/ui/button";
import { Container, SectionLabel } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { getSolutions } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = {
  title: "الحلول",
  description: "حلول أرضيات للمنازل والمساجد والمكاتب والمنشآت الصحية والرياضية والضيافة.",
};

export default async function SolutionsPage() {
  const solutions = await getSolutions();
  const [lead, ...rest] = solutions;

  return (
    <>
      <header className="border-b border-border">
        <Container className="py-16 md:py-24">
          <Reveal>
            <SectionLabel>الحلول</SectionLabel>
            <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <h1 className="max-w-3xl text-4xl font-medium leading-tight md:text-6xl">أين تُستخدم الأرضية</h1>
                <p className="mt-5 max-w-xl text-lg text-muted">
                  الحل هو المساحة أو الاستخدام، لا مجموعة شكلية. اختر المكان، ثم اقرأ ما يحتاجه قبل أن ترى المواد.
                </p>
              </div>
            </div>
          </Reveal>
          {solutions.length ? (
            <nav aria-label="فهرس الحلول" className="mt-10 flex flex-wrap gap-2">
              {solutions.map((solution, index) => (
                <Reveal key={solution.id} variant="in" delayMs={index * 40}>
                  <a
                    href={`#${solution.slug}`}
                    className="filter-pill inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-surface px-3 text-sm hover:border-accent"
                  >
                  <span className="font-latin text-taupe">{String(index + 1).padStart(2, "0")}</span>
                  {ar(solution.name)}
                  </a>
                </Reveal>
              ))}
            </nav>
          ) : (
            <p className="mt-8 text-muted">ستظهر المساحات هنا عند إضافتها.</p>
          )}
        </Container>
      </header>

      {lead ? (
        <Reveal variant="scale">
          <SolutionCard solution={lead} index={0} featured />
        </Reveal>
      ) : null}

      {rest.length ? (
        <section className="bg-surface py-16 md:py-24">
          <Container>
            <Reveal>
              <SectionLabel>بقية المساحات</SectionLabel>
              <h2 className="text-3xl font-medium">اختر نوع المكان</h2>
            </Reveal>
            <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
              {rest.map((solution, index) => (
                <Reveal key={solution.id} delayMs={(index % 2) * 100}>
                  <SolutionCard solution={solution} index={index + 1} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <section className="bg-charcoal py-16 text-ivory md:py-24">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <div className="max-w-xl">
              <SectionLabel>
                <span className="text-taupe">لم تجد المساحة</span>
              </SectionLabel>
              <h2 className="text-3xl font-medium md:text-4xl">صف المشروع، ونحدد المادة المناسبة</h2>
              <p className="mt-4 text-ivory/75">للاستخدامات الخاصة، أو للكميات، ابدأ بطلب عرض سعر بدل التصفح وحده.</p>
            </div>
          </Reveal>
          <Reveal delayMs={120}>
            <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contact?intent=quote" variant="accent">
              اطلب عرض سعر
            </Button>
            <Link
              href="/products"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-ivory/40 px-5 text-sm text-ivory"
            >
              استكشف المنتجات
            </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
