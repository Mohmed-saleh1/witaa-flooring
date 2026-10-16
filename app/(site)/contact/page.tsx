import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { InquiryForm } from "@/components/catalog/inquiry-form";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MaterialFrame } from "@/components/ui/media";
import { faq } from "@/content/site";
import { sceneAlt, scenePhotos } from "@/content/photos";
import { whatsappHref } from "@/lib/format";
import { intentLabels } from "@/lib/labels";
import { cn } from "@/lib/cn";
import { getSettings, getSolutions } from "@/lib/queries";
import { ar } from "@/lib/text";
import type { InquiryIntent } from "@/lib/types";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description: "اطلب عرض سعر، أو عينة، أو استشارة من فريق وِطاء.",
};

const titles: Record<InquiryIntent, string> = {
  buy: "طلب مادة",
  quote: "اطلب عرض سعر",
  sample: "اطلب عينة",
  consult: "تواصل مع مستشار",
};

const notes: Record<InquiryIntent, string> = {
  consult: "صف المكان وطريقة استخدامه. نساعدك على الموازنة بين المظهر، والتحمل، والصيانة، قبل تثبيت الاختيار.",
  quote: "أرسل المساحة والاستخدام والمدينة وأي شرط فني. نعود إليك بعرض يناسب الكمية وطبيعة العمل.",
  sample: "أخبرنا بالمادة والمدينة. نتواصل معك لترتيب إرسال العينة أو استلامها.",
  buy: "اكتب اسمك ورقم جوالك. الفريق يكمل معك تفاصيل المادة، ولا يتم الدفع داخل الموقع.",
};

const hints: Record<InquiryIntent, string> = {
  consult: "للموازنة قبل الاختيار",
  quote: "للمشاريع والكميات",
  sample: "لرؤية المادة في المكان",
  buy: "لطلب مادة محددة",
};

const prompts: Record<InquiryIntent, string[]> = {
  consult: ["نوع المكان", "طريقة الاستخدام", "المدينة"],
  quote: ["المساحة التقريبية", "الاستخدام", "المدينة", "أي شرط فني"],
  sample: ["المادة أو الفئة", "المدينة"],
  buy: ["المادة", "الكمية إن عُرفت", "المدينة"],
};

const placeholders: Record<InquiryIntent, string> = {
  consult: "نوع المساحة، طريقة الاستخدام، والمدينة",
  quote: "المساحة التقريبية، الاستخدام، المدينة، وأي شرط فني",
  sample: "اسم المادة أو الفئة، والمدينة",
  buy: "المادة، الكمية التقريبية، والمدينة",
};

const intentOrder: InquiryIntent[] = ["consult", "quote", "sample", "buy"];

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string; solution?: string }>;
}) {
  return (
    <Suspense fallback={<Container className="py-16">جارٍ تجهيز النموذج…</Container>}>
      <ContactBody searchParams={searchParams} />
    </Suspense>
  );
}

async function ContactBody({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string; solution?: string }>;
}) {
  const params = await searchParams;
  const intent = isIntent(params.intent) ? params.intent : "consult";
  const [settings, solutions] = await Promise.all([getSettings(), getSolutions()]);
  const solution = solutions.find((item) => item.slug === params.solution);
  const whatsapp = whatsappHref(settings.whatsappNumber, [
    "مرحبًا وِطاء،",
    solution ? `أود الحديث عن ${ar(solution.name)}` : "أود الاستفسار عن حلول الأرضيات.",
  ]);
  const details = [
    { label: "العنوان", value: ar(settings.address) },
    { label: "التوصيل", value: ar(settings.deliveryNote) },
    { label: "البريد", value: settings.contactEmail, href: settings.contactEmail ? `mailto:${settings.contactEmail}` : undefined, latin: true },
    { label: "الهاتف", value: settings.contactPhone, href: settings.contactPhone ? `tel:${settings.contactPhone}` : undefined, latin: true },
  ].filter((item) => item.value);

  return (
    <>
      <section className="border-b border-border/80">
        <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <div>
            <Eyebrow>تواصل معنا</Eyebrow>
            <h1 className="max-w-xl text-4xl font-medium leading-[1.2] md:text-6xl">{titles[intent]}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{notes[intent]}</p>
            {solution ? (
              <Link
                href={`/solutions/${solution.slug}`}
                className="mt-6 inline-flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 text-sm"
              >
                <span className="text-taupe">بخصوص</span>
                <span className="font-medium">{ar(solution.name)}</span>
              </Link>
            ) : null}
            <nav aria-label="نوع الطلب" className="mt-8 grid gap-3 sm:grid-cols-2">
              {intentOrder.map((key, index) => {
                const current = key === intent;
                return (
                  <Link
                    key={key}
                    href={intentHref(key, solution?.slug)}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "rounded-lg border p-4 transition-colors",
                      current ? "border-charcoal bg-charcoal text-ivory" : "border-border bg-surface hover:border-charcoal",
                    )}
                  >
                    <span className="font-latin text-xs text-taupe">{String(index + 1).padStart(2, "0")}</span>
                    <span className="mt-2 block font-medium">{intentLabels[key]}</span>
                    <span className={cn("mt-1 block text-sm", current ? "text-ivory/75" : "text-muted")}>{hints[key]}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="mt-8 rounded-lg border border-border p-5">
              <p className="text-sm text-accent">ماذا نذكر في الرسالة</p>
              <ul className="mt-4 space-y-3">
                {prompts[intent].map((item, index) => (
                  <li key={item} className="flex items-baseline gap-3 text-sm">
                    <span className="font-latin text-taupe">{String(index + 1).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:sticky lg:top-24">
            <InquiryForm
              key={`${intent}:${solution?.id ?? "general"}`}
              intent={intent}
              solutionId={solution?.id}
              title="أرسل بياناتك"
              intro="الاسم والجوال يكفيان لنبدأ. لا يتم الدفع داخل الموقع."
              columns
              showIntent={false}
              messagePlaceholder={placeholders[intent]}
              className="field-wells shadow-[0_18px_40px_rgb(36_35_33/8%)] lg:p-10"
            />
          </div>
        </Container>
      </section>

      {details.length || whatsapp ? (
        <section className="border-b border-border/80 bg-surface">
          <Container className="grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
            {details.map((item) => (
              <div key={item.label}>
                <p className="text-sm text-taupe">{item.label}</p>
                <p className={cn("mt-1", item.latin && "font-latin")}>
                  {item.href ? <a href={item.href}>{item.value}</a> : item.value}
                </p>
              </div>
            ))}
            {whatsapp ? (
              <Button href={whatsapp} variant="outline" className="w-fit">
                افتح واتساب
              </Button>
            ) : null}
          </Container>
        </section>
      ) : null}

      <section className="py-16 md:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div>
            <Eyebrow>قبل الإرسال</Eyebrow>
            <h2 className="max-w-md text-3xl font-medium leading-snug md:text-4xl">ما الذي يحدث بعد الطلب</h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              يصل الطلب إلى الفريق مرتبطًا بنوعه. لا يتم الدفع داخل الموقع، ويُرتَّب التركيب والتوصيل حسب المدينة.
            </p>
            <MaterialFrame
              slug="hospitality"
              label="الضيافة"
              image={scenePhotos.hospitality}
              alt={sceneAlt.hospitality}
              className="frame-zoom mt-8 min-h-72 rounded-lg shadow-[0_18px_40px_rgb(36_35_33/8%)]"
            />
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faq.slice(1).map((item) => (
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
                <p className="mt-3 max-w-xl leading-relaxed text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

function intentHref(intent: InquiryIntent, solution?: string) {
  const query = new URLSearchParams({ intent });
  if (solution) query.set("solution", solution);
  return `/contact?${query.toString()}`;
}

function isIntent(value: string | undefined): value is InquiryIntent {
  return value === "buy" || value === "quote" || value === "sample" || value === "consult";
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-sm text-accent">
      <span className="h-px w-10 bg-accent" aria-hidden />
      {children}
    </p>
  );
}
