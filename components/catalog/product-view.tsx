import Link from "next/link";
import { Gallery } from "@/components/catalog/gallery";
import { Breadcrumbs, ProductCard, ProjectCard } from "@/components/catalog/cards";
import { InquiryForm } from "@/components/catalog/inquiry-form";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteUrl, whatsappHref, formatSar } from "@/lib/format";
import { availabilityLabels } from "@/lib/labels";
import { ar } from "@/lib/text";
import type { Availability, PublicProduct, PublicProject, PublicSettings } from "@/lib/types";

const availabilityTone: Record<Availability, string> = {
  available: "bg-success",
  on_request: "bg-warning",
  unavailable: "bg-error",
};

export function ProductView({
  product,
  settings,
  related,
  relatedLabel,
  projects,
}: {
  product: PublicProduct;
  settings: PublicSettings;
  related: PublicProduct[];
  relatedLabel: string;
  projects: PublicProject[];
}) {
  const name = ar(product.name);
  const price = formatSar(product.priceSar);
  const whatsapp = whatsappHref(settings.whatsappNumber, [
    "مرحبًا وِطاء،",
    `أرغب بالاستفسار عن: ${name}`,
    `${siteUrl()}/products/${product.slug}`,
  ]);
  const quoteHref = `/contact?intent=quote&product=${product.slug}`;
  const sampleHref = `/contact?intent=sample&product=${product.slug}`;

  return (
    <article>
      <Container className="py-12 md:py-16">
        <Breadcrumbs
          items={[
            { href: "/", label: "الرئيسية" },
            { href: "/products", label: "المنتجات" },
            { href: `/products/${product.category.slug}`, label: ar(product.category.name) },
            { label: name },
          ]}
        />
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(18.5rem,0.85fr)] lg:gap-x-12">
          <div className="lg:col-start-1 lg:row-start-1">
            <Gallery
              images={product.images}
              name={name}
              slug={product.slug}
              controls
              frameClassName="min-h-[24rem] md:min-h-[36rem]"
            />
          </div>
          <aside className="lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-start">
            <p className="text-sm text-accent">
              <Link href={`/products/${product.category.slug}`} className="underline-offset-4 hover:underline">
                {ar(product.category.name)}
              </Link>
              {product.featured ? <span className="text-taupe"> · مادة مختارة</span> : null}
            </p>
            <h1 className="mt-3 text-4xl font-medium leading-tight md:text-5xl">{name}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">{ar(product.description)}</p>
            <p className="mt-8 font-latin text-3xl">{price ?? "حسب المشروع"}</p>
            <p className="mt-2 text-sm text-muted">
              {price ? "السعر مرجع للتقدير، ويُؤكد مع الكمية." : "يُحدَّد حسب الكمية والمشروع."}
            </p>
            <dl className="mt-6 divide-y divide-border border-y border-border">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted">التوفر</dt>
                <dd className="flex items-center gap-2">
                  <span className={`size-2 rounded-full ${availabilityTone[product.availability]}`} aria-hidden />
                  {availabilityLabels[product.availability]}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted">المادة</dt>
                <dd>{ar(product.material)}</dd>
              </div>
            </dl>
            {ar(settings.deliveryNote) ? (
              <p className="mt-5 text-sm leading-relaxed text-muted">
                <span className="mb-1 block text-charcoal">التوصيل</span>
                {ar(settings.deliveryNote)}
              </p>
            ) : null}
            <div className="mt-8 flex flex-col gap-3">
              {whatsapp ? (
                <Button href={whatsapp} className="w-full">
                  اطلب عبر واتساب
                </Button>
              ) : null}
              <Button href="#request" variant={whatsapp ? "outline" : "primary"} className="w-full">
                أرسل بياناتك
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button href={sampleHref} variant="outline" className="w-full">
                  اطلب عينة
                </Button>
                <Button href={quoteHref} variant="outline" className="w-full">
                  عرض سعر
                </Button>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted">لا يتم الدفع داخل الموقع. الفريق يكمل معك الكمية والمدينة.</p>
          </aside>
          <div className="space-y-14 lg:col-start-1 lg:row-start-2">
            {product.specifications.length ? (
              <section>
                <Eyebrow>المواصفات</Eyebrow>
                <h2 className="text-3xl font-medium">ما الذي يميّز {name}</h2>
                <ol className="mt-6 divide-y divide-border border-y border-border">
                  {product.specifications.map((spec, index) => (
                    <li key={ar(spec.label)} className="grid gap-2 py-5 sm:grid-cols-[4rem_1fr]">
                      <span className="font-latin text-sm text-accent">{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <h3 className="text-lg font-medium">{ar(spec.label)}</h3>
                        <p className="mt-1 text-muted">{ar(spec.value)}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}
            {product.applications.length ? (
              <section>
                <Eyebrow>الاستخدام</Eyebrow>
                <h2 className="text-3xl font-medium">أين تُستخدم</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {product.applications.map((item) => (
                    <li key={ar(item)} className="rounded-lg border border-border bg-surface px-4 py-4">
                      {ar(item)}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {product.sizes.length ? (
              <section>
                <Eyebrow>المقاسات</Eyebrow>
                <h2 className="text-3xl font-medium">المقاسات المتوفرة</h2>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {product.sizes.map((item) => (
                    <li key={ar(item)} className="rounded-md border border-border bg-surface px-4 py-2 text-sm">
                      {ar(item)}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {product.colors.length ? (
              <section>
                <Eyebrow>الألوان</Eyebrow>
                <h2 className="text-3xl font-medium">الألوان</h2>
                <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {product.colors.map((color) => (
                    <li key={ar(color.name)} className="rounded-lg border border-border bg-surface p-3">
                      <span
                        className="block h-16 rounded-md border border-border"
                        style={{ background: color.hex }}
                        aria-hidden
                      />
                      <span className="mt-3 block text-sm">{ar(color.name)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        </div>
      </Container>

      {product.solutions.length ? (
        <section className="border-t border-border py-16 md:py-24">
          <Container>
            <Eyebrow>الحلول</Eyebrow>
            <h2 className="text-3xl font-medium md:text-4xl">مساحات تناسب هذه المادة</h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {product.solutions.map((solution) => (
                <li key={solution.id}>
                  <Link
                    href={`/solutions/${solution.slug}`}
                    className="group flex h-full flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent"
                  >
                    <span className="text-sm text-accent">حل</span>
                    <span className="mt-2 text-2xl font-medium group-hover:text-accent">{ar(solution.name)}</span>
                    <span className="mt-3 text-sm leading-relaxed text-muted">{ar(solution.description)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {related.length ? (
        <section className="bg-surface py-16 md:py-24">
          <Container>
            <Eyebrow>المواد</Eyebrow>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl font-medium md:text-4xl">{relatedLabel}</h2>
              <Link href={`/products/${product.category.slug}`} className="text-sm text-accent">
                {ar(product.category.name)}
              </Link>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {projects.length ? (
        <section className="py-16 md:py-24">
          <Container>
            <Eyebrow>المشاريع</Eyebrow>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl font-medium md:text-4xl">ظهرت في</h2>
              <Link href="/projects" className="text-sm text-accent">
                كل المشاريع
              </Link>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <section id="request" className="scroll-mt-28 bg-charcoal py-16 text-ivory md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="mb-4 flex items-center gap-3 text-sm text-taupe">
              <span className="h-px w-10 bg-taupe" aria-hidden />
              الخطوة التالية
            </p>
            <h2 className="text-3xl font-medium md:text-4xl">اطلب {name}</h2>
            <p className="mt-4 leading-relaxed text-ivory/75">
              أرسل اسمك ورقم جوالك، واختر شراء أو عينة أو عرض سعر. يصل الطلب مرتبطًا بهذه المادة.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              {whatsapp ? (
                <Button href={whatsapp} variant="inverse">
                  اطلب عبر واتساب
                </Button>
              ) : null}
              <Link
                href={sampleHref}
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-ivory/40 px-5 text-sm text-ivory"
              >
                اطلب عينة
              </Link>
            </div>
          </div>
          <InquiryForm
            intent="buy"
            productId={product.id}
            title="أرسل بياناتك"
            intro="الاسم والجوال يكفيان لنبدأ. يمكن تغيير نوع الطلب قبل الإرسال."
            columns
            className="field-wells"
          />
        </Container>
      </section>
    </article>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-sm text-accent">
      <span className="h-px w-10 bg-accent" aria-hidden />
      {children}
    </p>
  );
}
