import type { Metadata } from "next";
import Link from "next/link";
import { sceneAlt, scenePhotos } from "@/content/photos";
import { about, brand, faq, features } from "@/content/site";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EnterSequence } from "@/components/ui/enter-sequence";
import { FrameImage, MaterialFrame } from "@/components/ui/media";
import { Reveal } from "@/components/ui/reveal";
import { whatsappHref } from "@/lib/format";
import { cn } from "@/lib/cn";
import { getCategories, getSettings, getSolutions } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = {
  title: "عن وِطاء",
  description: "وِطاء حلول أرضيات للمساحات المختلفة. مادة، ووظيفة، وفهم للمكان.",
};

export default async function AboutPage() {
  const [categories, allSolutions, settings] = await Promise.all([getCategories(), getSolutions(), getSettings()]);
  const solutions = features.solutions ? allSolutions : [];
  const whatsapp = whatsappHref(settings.whatsappNumber, ["مرحبًا وِطاء،", "أود التعرف على حلول الأرضيات."]);
  const reach = [
    { label: "العنوان", value: ar(settings.address) },
    { label: "التوصيل", value: ar(settings.deliveryNote) },
    { label: "البريد", value: settings.contactEmail, href: settings.contactEmail ? `mailto:${settings.contactEmail}` : undefined, latin: true },
    { label: "الهاتف", value: settings.contactPhone, href: settings.contactPhone ? `tel:${settings.contactPhone}` : undefined, latin: true },
  ].filter((item) => item.value);

  return (
    <>
      <section className="border-b border-border/80">
        <div className="grid lg:min-h-[32rem] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <EnterSequence className="flex flex-col justify-center px-5 py-16 md:px-12 lg:py-20">
            <Eyebrow>{brand.descriptor}</Eyebrow>
            <h1 className="max-w-xl text-4xl font-medium leading-[1.22] md:text-6xl">{brand.slogan}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{about.lead}</p>
          </EnterSequence>
          <Reveal variant="scale" className="p-3 sm:p-5 lg:py-6 lg:pe-6 lg:ps-2">
            {/* Poster-style collage with its own title banners: keep it uncropped, no overlay or zoom. */}
            <div className="relative mx-auto aspect-square w-full max-w-[40rem] overflow-hidden rounded-lg shadow-[0_18px_40px_rgb(36_35_33/8%)]">
              <FrameImage src={scenePhotos.homes} alt={sceneAlt.homes} priority sizes="(min-width: 1024px) 40rem, 100vw" fit="contain" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <Reveal>
            <Eyebrow>عن وِطاء</Eyebrow>
            <h2 className="max-w-2xl text-3xl font-medium leading-snug md:text-5xl">مادة، ومساحة، ومشروع</h2>
          </Reveal>
          <ol className="mt-10 divide-y divide-border border-y border-border">
            {about.sections.map((section, index) => (
              <li
                key={section.title}
                className="solution-row grid gap-4 py-10 md:grid-cols-[4.5rem_14rem_minmax(0,1fr)] md:items-start md:gap-8 md:py-12"
              >
                <Reveal delayMs={index * 80} className="contents">
                  <span className="font-latin text-sm text-taupe">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="text-2xl font-medium md:text-3xl">{section.title}</h3>
                  <p className="max-w-2xl text-lg leading-relaxed text-muted">{section.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-charcoal py-20 text-ivory md:py-28">
        <Container>
          <Reveal>
          <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <div>
              <Eyebrow onDark>{brand.slogan}</Eyebrow>
              <h2 className="max-w-xl text-3xl font-medium leading-snug md:text-5xl">{about.approach.title}</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/80">{brand.heroBody}</p>
            </div>
            <MaterialFrame
              slug="offices"
              label="المكاتب"
              image={scenePhotos.offices}
              alt={sceneAlt.offices}
              className="frame-zoom min-h-[22rem] rounded-lg"
            />
          </div>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-lg bg-ivory/15 md:grid-cols-2">
            {about.approach.points.map((point, index) => (
              <Reveal key={point.title} delayMs={index * 90} className="bg-charcoal">
              <article className="story-panel h-full p-6 md:p-8">
                <p className="font-latin text-sm text-taupe">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-2xl font-medium">{point.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">{point.body}</p>
              </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <Reveal>
          <Eyebrow>المسار</Eyebrow>
          <h2 className="max-w-2xl text-3xl font-medium leading-snug md:text-5xl">{about.path.title}</h2>
          </Reveal>
          <ol className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {about.path.steps.map((step, index) => (
              <li key={step.title} className="path-card flex h-full flex-col rounded-lg border border-border bg-surface p-6">
                <Reveal delayMs={index * 90} className="flex h-full flex-col">
                  <span className="font-latin text-sm text-taupe">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-xl font-medium">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/products">استكشف المنتجات</Button>
            {features.solutions ? (
              <Button href="/solutions" variant="outline">
                اكتشف الحلول
              </Button>
            ) : null}
          </div>
        </Container>
      </section>

      {categories.length ? (
        <section className="bg-surface py-20 md:py-28">
          <Container>
            <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>المواد</Eyebrow>
                <h2 className="max-w-2xl text-3xl font-medium leading-snug md:text-5xl">ما الذي نختاره للأرض</h2>
              </div>
              <Link href="/products" className="link-accent shrink-0 pb-1 text-sm text-accent">
                كل المنتجات
              </Link>
            </div>
            </Reveal>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category, index) => (
                <Reveal key={category.id} delayMs={(index % 3) * 80}>
                <Link href={`/products/${category.slug}`} className="group block">
                  <MaterialFrame
                    slug={category.slug}
                    label={ar(category.name)}
                    image={category.image}
                    alt={ar(category.name)}
                    className="card-lift frame-zoom min-h-64 rounded-lg shadow-[0_18px_40px_rgb(36_35_33/8%)]"
                  />
                  <h3 className="mt-4 text-xl font-medium transition-colors group-hover:text-accent">{ar(category.name)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{ar(category.description)}</p>
                </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {solutions.length ? (
        <section className="py-20 md:py-28">
          <Container>
            <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>المساحات</Eyebrow>
                <h2 className="max-w-2xl text-3xl font-medium leading-snug md:text-5xl">أين تُستخدم الأرضية</h2>
              </div>
              <Link href="/solutions" className="shrink-0 pb-1 text-sm text-accent">
                كل الحلول
              </Link>
            </div>
            <p className="mt-4 max-w-2xl text-muted">الاستخدام يسبق الشكل. كل مساحة لها احتياج، ثم مادة تناسبه.</p>
            </Reveal>
            <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
              {solutions.map((solution, index) => (
                <li key={solution.id} className="border-t border-border">
                  <Reveal delayMs={(index % 2) * 70} variant="in">
                  <Link href={`/solutions/${solution.slug}`} className="solution-row group block py-5">
                    <h3 className="text-xl font-medium transition-colors group-hover:text-accent">{ar(solution.name)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{ar(solution.description)}</p>
                  </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section className="bg-surface py-20 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <Reveal>
          <div>
            <Eyebrow>التواصل</Eyebrow>
            <h2 className="text-3xl font-medium leading-snug md:text-5xl">التوصيل والتواصل</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              أرسل طلبك وسيتواصل معك الفريق. العينة وعرض السعر والتركيب تُرتَّب حسب المدينة ونوع الأرضية.
            </p>
            {reach.length ? (
              <dl className="mt-8 space-y-4">
                {reach.map((item) => (
                  <div key={item.label}>
                    <dt className="text-sm text-taupe">{item.label}</dt>
                    <dd className={cn("mt-1", item.latin && "font-latin")}>
                      {item.href ? <a href={item.href}>{item.value}</a> : item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <div className="mt-8 flex flex-col gap-3">
              <Button href="/contact?intent=consult">تواصل مع مستشار</Button>
              <Button href="/contact?intent=sample" variant="outline">
                اطلب عينة
              </Button>
              <Button href="/contact?intent=quote" variant="ghost">
                اطلب عرض سعر
              </Button>
              {whatsapp ? (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 text-sm text-accent"
                >
                  افتح
                  <WhatsAppIcon className="size-4" />
                </a>
              ) : null}
            </div>
          </div>
          </Reveal>
          <Reveal delayMs={100}>
          <div>
            <Eyebrow>طريقة العمل</Eyebrow>
            <h2 className="text-3xl font-medium md:text-4xl">قبل أن تراسلنا</h2>
            <div className="mt-8 divide-y divide-border border-y border-border">
              {faq.map((item) => (
                <details key={item.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <span
                      aria-hidden
                      className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-lg leading-none text-taupe transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl leading-relaxed text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
          </Reveal>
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
