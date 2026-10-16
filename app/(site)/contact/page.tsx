import type { Metadata } from "next";
import { Suspense } from "react";
import { InquiryForm } from "@/components/catalog/inquiry-form";
import { Container, SectionLabel } from "@/components/ui/container";
import { whatsappHref } from "@/lib/format";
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

  return (
    <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-2">
      <div>
        <SectionLabel>تواصل معنا</SectionLabel>
        <h1 className="text-4xl font-medium md:text-5xl">{titles[intent]}</h1>
        <p className="mt-4 text-muted">
          أرسل بياناتك وسيتواصل معك الفريق، أو انتقل مباشرة إلى واتساب. لا يوجد دفع داخل الموقع.
        </p>
        <dl className="mt-8 space-y-3 text-sm">
          <div>
            <dt className="text-muted">العنوان</dt>
            <dd>{ar(settings.address)}</dd>
          </div>
          <div>
            <dt className="text-muted">التوصيل</dt>
            <dd>{ar(settings.deliveryNote)}</dd>
          </div>
          {settings.contactEmail ? (
            <div>
              <dt className="text-muted">البريد</dt>
              <dd className="font-latin">
                <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
              </dd>
            </div>
          ) : null}
        </dl>
        {whatsapp ? (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center text-accent">
            افتح واتساب
          </a>
        ) : null}
      </div>
      <InquiryForm intent={intent} solutionId={solution?.id} title={titles[intent]} />
    </Container>
  );
}

function isIntent(value: string | undefined): value is InquiryIntent {
  return value === "buy" || value === "quote" || value === "sample" || value === "consult";
}
