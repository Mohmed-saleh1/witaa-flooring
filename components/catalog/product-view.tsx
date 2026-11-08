import Link from "next/link";
import { features } from "@/content/site";
import { Gallery } from "@/components/catalog/gallery";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { ProductCard, ProjectCard } from "@/components/catalog/cards";
import { DetailBand, DetailCta, DetailFacts, DetailHero, Eyebrow, ResourceCard } from "@/components/catalog/detail";
import { InquiryForm } from "@/components/catalog/inquiry-form";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";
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
  const cover = product.images[0];
  const hasDossier =
    product.images.length > 1 ||
    product.specifications.length > 0 ||
    product.applications.length > 0 ||
    product.sizes.length > 0 ||
    product.colors.length > 0;

  return (
    <article>
      <DetailHero
        image={cover?.src}
        alt={ar(cover?.alt, name)}
        slug={product.slug}
        crumbs={[
          { href: "/", label: "الرئيسية" },
          { href: "/products", label: "المنتجات" },
          { href: `/products/${product.category.slug}`, label: ar(product.category.name) },
          { label: name },
        ]}
        kicker={product.featured ? `${ar(product.category.name)} · مادة مختارة` : ar(product.category.name)}
        title={name}
        lede={ar(product.description)}
        actions={
          <>
            {whatsapp ? (
              <Button href={whatsapp} variant="inverse">
                <>
                  اطلب عبر
                  <WhatsAppIcon className="size-4" />
                </>
              </Button>
            ) : null}
            <Button href="#request" variant={whatsapp ? "inverseOutline" : "inverse"}>
              أرسل بياناتك
            </Button>
          </>
        }
      />
      <DetailFacts
        items={[
          {
            label: "التوفر",
            value: (
              <span className="inline-flex items-center gap-2">
                <span className={`size-2 rounded-full ${availabilityTone[product.availability]}`} aria-hidden />
                {availabilityLabels[product.availability]}
              </span>
            ),
          },
          { label: "المادة", value: ar(product.material) },
          { label: "السعر", value: price ? <span className="font-latin">{price}</span> : "حسب المشروع" },
          { label: "التصنيف", value: ar(product.category.name) },
        ]}
      />

      <Container className="py-14 md:py-20">
        <div className={cn("grid items-start gap-12", hasDossier && "lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16")}>
          {hasDossier ? (
            <div className="space-y-16">
              {product.images.length > 1 ? (
                <Reveal>
                <section>
                  <Eyebrow>الصور</Eyebrow>
                  <h2 className="text-3xl font-medium">تفاصيل الخامة</h2>
                  <div className="mt-8">
                    <Gallery
                      images={product.images}
                      name={name}
                      slug={product.slug}
                      controls
                      frameClassName="min-h-[22rem] md:min-h-[34rem]"
                    />
                  </div>
                </section>
                </Reveal>
              ) : null}
              {product.specifications.length ? (
                <Reveal>
                <section>
                  <Eyebrow>المواصفات</Eyebrow>
                  <h2 className="text-3xl font-medium">ما الذي يميّز {name}</h2>
                  <dl className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
                    {product.specifications.map((spec) => (
                      <div key={ar(spec.label)} className="bg-surface px-5 py-5">
                        <dt className="text-sm text-accent">{ar(spec.label)}</dt>
                        <dd className="mt-2 text-lg leading-relaxed">{ar(spec.value)}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
                </Reveal>
              ) : null}
              {product.applications.length ? (
                <Reveal>
                <section>
                  <Eyebrow>الاستخدام</Eyebrow>
                  <h2 className="text-3xl font-medium">أين تُستخدم</h2>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {product.applications.map((item) => (
                      <li key={ar(item)} className="flex items-start gap-3 rounded-lg border border-border bg-surface px-4 py-4">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                        <span>{ar(item)}</span>
                      </li>
                    ))}
                  </ul>
                </section>
                </Reveal>
              ) : null}
              {product.sizes.length ? (
                <Reveal>
                <section>
                  <Eyebrow>المقاسات</Eyebrow>
                  <h2 className="text-3xl font-medium">المقاسات المتوفرة</h2>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {product.sizes.map((item) => (
                      <li key={ar(item)} className="rounded-md border border-border bg-surface px-4 py-3 text-sm">
                        {ar(item)}
                      </li>
                    ))}
                  </ul>
                </section>
                </Reveal>
              ) : null}
              {product.colors.length ? (
                <Reveal>
                <section>
                  <Eyebrow>الألوان</Eyebrow>
                  <h2 className="text-3xl font-medium">الألوان</h2>
                  <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {product.colors.map((color) => (
                      <li key={ar(color.name)} className="overflow-hidden rounded-lg border border-border bg-surface">
                        <span className="block h-20 border-b border-border" style={{ background: color.hex }} aria-hidden />
                        <span className="block px-3 py-3">
                          <span className="block text-sm">{ar(color.name)}</span>
                          <span className="mt-1 block font-latin text-xs text-taupe" dir="ltr">
                            {color.hex}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
                </Reveal>
              ) : null}
            </div>
          ) : null}
          <Reveal variant="start" delayMs={80}>
          <aside className="h-fit rounded-lg border border-border bg-surface p-6 shadow-[0_18px_40px_rgb(36_35_33/8%)] lg:sticky lg:top-28">
            <p className="text-sm text-muted">السعر</p>
            <p className={cn("mt-1 text-3xl", price && "font-latin")}>{price ?? "حسب المشروع"}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {price ? "السعر مرجع للتقدير، ويُؤكد مع الكمية." : "يُحدَّد حسب الكمية والمشروع."}
            </p>
            <p className="mt-5 flex items-center gap-2 text-sm">
              <span className={`size-2 rounded-full ${availabilityTone[product.availability]}`} aria-hidden />
              {availabilityLabels[product.availability]}
            </p>
            {ar(settings.deliveryNote) ? (
              <p className="mt-5 border-t border-border pt-5 text-sm leading-relaxed text-muted">
                <span className="mb-1 block text-charcoal">التوصيل</span>
                {ar(settings.deliveryNote)}
              </p>
            ) : null}
            <div className="mt-6 flex flex-col gap-3">
              {whatsapp ? (
                <Button href={whatsapp} className="w-full">
                  <>
                  اطلب عبر
                  <WhatsAppIcon className="size-4" />
                </>
                </Button>
              ) : null}
              <Button href="#request" variant={whatsapp ? "outline" : "primary"} className="w-full">
                أرسل بياناتك
              </Button>
            </div>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <Link href={sampleHref} className="text-accent">
                اطلب عينة
              </Link>
              <Link href={quoteHref} className="text-accent">
                اطلب عرض سعر
              </Link>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">لا يتم الدفع داخل الموقع. الفريق يكمل معك الكمية والمدينة.</p>
          </aside>
          </Reveal>
        </div>
      </Container>

      {features.solutions && product.solutions.length ? (
        <DetailBand eyebrow="الحلول" title="مساحات تناسب هذه المادة">
          <ul className="grid gap-8 md:grid-cols-2">
            {product.solutions.map((solution, index) => (
              <li key={solution.id}>
                <Reveal delayMs={(index % 2) * 90}>
                <ResourceCard
                  href={`/solutions/${solution.slug}`}
                  slug={solution.slug}
                  image={solution.image}
                  kicker="حل"
                  title={ar(solution.name)}
                  body={ar(solution.description)}
                />
                </Reveal>
              </li>
            ))}
          </ul>
        </DetailBand>
      ) : null}

      {related.length ? (
        <DetailBand
          eyebrow="المواد"
          title={relatedLabel}
          href={`/products/${product.category.slug}`}
          action={ar(product.category.name)}
          surface
        >
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.id} delayMs={(index % 3) * 80}>
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </DetailBand>
      ) : null}

      {projects.length ? (
        <DetailBand eyebrow="المشاريع" title="ظهرت في" href="/projects" action="كل المشاريع">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.id} delayMs={(index % 3) * 80}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </DetailBand>
      ) : null}

      <DetailCta
        kicker="الخطوة التالية"
        title={`اطلب ${name}`}
        body="أرسل اسمك ورقم جوالك، واختر شراء أو عينة أو عرض سعر. يصل الطلب مرتبطًا بهذه المادة."
        actions={
          <>
            {whatsapp ? (
              <Button href={whatsapp} variant="inverse">
                <>
                  اطلب عبر
                  <WhatsAppIcon className="size-4" />
                </>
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
          intent="buy"
          productId={product.id}
          title="أرسل بياناتك"
          intro="الاسم والجوال يكفيان لنبدأ. يمكن تغيير نوع الطلب قبل الإرسال."
          columns
          className="field-wells"
        />
      </DetailCta>
    </article>
  );
}
