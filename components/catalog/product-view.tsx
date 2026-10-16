import Link from "next/link";
import { Gallery } from "@/components/catalog/gallery";
import { Breadcrumbs } from "@/components/catalog/cards";
import { InquiryForm } from "@/components/catalog/inquiry-form";
import { Button } from "@/components/ui/button";
import { siteUrl, whatsappHref, formatSar } from "@/lib/format";
import { availabilityLabels } from "@/lib/labels";
import { ar } from "@/lib/text";
import type { PublicProduct, PublicSettings } from "@/lib/types";

export function ProductView({ product, settings }: { product: PublicProduct; settings: PublicSettings }) {
  const price = formatSar(product.priceSar);
  const whatsapp = whatsappHref(settings.whatsappNumber, [
    "مرحبًا وِطاء،",
    `أرغب بالاستفسار عن: ${ar(product.name)}`,
    `${siteUrl()}/products/${product.slug}`,
  ]);

  return (
    <article className="mx-auto grid max-w-6xl gap-12 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
      <div>
        <Breadcrumbs
          items={[
            { href: "/", label: "الرئيسية" },
            { href: "/products", label: "المنتجات" },
            { href: `/products/${product.category.slug}`, label: ar(product.category.name) },
            { label: ar(product.name) },
          ]}
        />
        <Gallery images={product.images} name={ar(product.name)} slug={product.slug} />
        <div className="mt-10 max-w-2xl">
          <p className="text-sm text-muted">{ar(product.category.name)}</p>
          <h1 className="mt-2 text-4xl font-medium leading-tight md:text-5xl">{ar(product.name)}</h1>
          <p className="mt-6 text-lg">{ar(product.description)}</p>
        </div>
        <dl className="mt-10 divide-y divide-border border-y border-border">
          <SpecRow label="المادة" value={ar(product.material)} />
          <SpecRow label="التوفر" value={availabilityLabels[product.availability]} />
          <SpecRow label="السعر" value={price ?? "يُحدَّد حسب الكمية والمشروع"} />
        </dl>
        {product.specifications.length ? (
          <section className="mt-12">
            <h2 className="text-2xl font-medium">المواصفات</h2>
            <table className="mt-4 w-full border-collapse text-sm">
              <caption className="sr-only">مواصفات {ar(product.name)}</caption>
              <tbody>
                {product.specifications.map((spec) => (
                  <tr key={ar(spec.label)} className="border-b border-border">
                    <th scope="row" className="w-2/5 py-3 text-right font-medium">
                      {ar(spec.label)}
                    </th>
                    <td className="py-3 text-muted">{ar(spec.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ) : null}
        {product.sizes.length ? <ChipList title="المقاسات" items={product.sizes.map((item) => ar(item))} /> : null}
        {product.colors.length ? (
          <section className="mt-10">
            <h2 className="text-2xl font-medium">الألوان</h2>
            <ul className="mt-4 flex flex-wrap gap-4">
              {product.colors.map((color) => (
                <li key={ar(color.name)} className="flex items-center gap-3">
                  <span className="h-8 w-8 rounded-sm border border-border" style={{ background: color.hex }} aria-hidden />
                  <span>{ar(color.name)}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {product.applications.length ? (
          <ChipList title="الاستخدامات" items={product.applications.map((item) => ar(item))} />
        ) : null}
        {product.solutions.length ? (
          <section className="mt-10">
            <h2 className="text-2xl font-medium">الحلول المناسبة</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {product.solutions.map((solution) => (
                <li key={solution.id}>
                  <Link href={`/solutions/${solution.slug}`} className="inline-flex min-h-11 items-center rounded-md border border-border px-4 hover:border-accent">
                    {ar(solution.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-lg bg-charcoal p-6 text-ivory">
          <p className="text-sm text-taupe">طلب المادة</p>
          <p className="mt-3 text-2xl font-medium">{price ?? "حسب المشروع"}</p>
          <p className="mt-3 text-sm text-ivory/75">السعر مرجع للتقدير. إتمام الطلب يتم عبر واتساب أو بترك بياناتك ليتواصل معك الفريق.</p>
          {whatsapp ? (
            <Button href={whatsapp} variant="inverse" className="mt-6 w-full">
              اطلب عبر واتساب
            </Button>
          ) : null}
        </div>
        <div className="mt-4">
          <InquiryForm
            intent="buy"
            productId={product.id}
            title="أو أرسل بياناتك"
            intro="الاسم والجوال يكفيان لنبدأ. يمكن طلب عينة أو عرض سعر من نوع الطلب."
          />
        </div>
      </aside>
    </article>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[8rem_1fr] gap-4 py-4">
      <dt className="text-muted">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function ChipList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-medium">{title}</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="rounded-md bg-surface px-3 py-2 text-sm">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
