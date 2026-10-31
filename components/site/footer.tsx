import Link from "next/link";
import { cacheLife } from "next/cache";
import { brand } from "@/content/site";
import { whatsappHref } from "@/lib/format";
import { navItems } from "@/lib/labels";
import { ar } from "@/lib/text";
import type { PublicSettings } from "@/lib/types";
import { Logo } from "@/components/site/logo";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

async function copyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer({ settings }: { settings: PublicSettings }) {
  const whatsapp = whatsappHref(settings.whatsappNumber, ["مرحبًا وِطاء، أود الاستفسار عن حلول الأرضيات."]);
  const items = navItems;
  const year = await copyrightYear();
  const contacts = [
    settings.address.ar ? { key: "address", label: "العنوان", value: ar(settings.address) } : null,
    settings.contactPhone
      ? {
          key: "phone",
          label: "الهاتف",
          value: settings.contactPhone,
          href: `tel:${settings.contactPhone}`,
          latin: true,
        }
      : null,
    settings.contactEmail
      ? {
          key: "email",
          label: "البريد",
          value: settings.contactEmail,
          href: `mailto:${settings.contactEmail}`,
          latin: true,
        }
      : null,
    whatsapp
      ? {
          key: "whatsapp",
          label: (
            <>
              <WhatsAppIcon className="size-4 text-taupe" />
              <span className="sr-only">واتساب</span>
            </>
          ),
          value: "راسل الفريق",
          href: whatsapp,
          external: true,
        }
      : null,
    settings.deliveryNote.ar ? { key: "delivery", label: "التوصيل", value: ar(settings.deliveryNote) } : null,
  ].filter((item) => item != null);

  return (
    <>
      <footer className="mt-auto bg-charcoal text-ivory">
        <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-taupe/80 to-transparent" />
        <Container className="flex flex-col gap-8 border-b border-ivory/10 py-14 md:flex-row md:items-end md:justify-between md:py-16">
          <Reveal>
          <div>
            <p className="flex items-center gap-3 text-sm text-taupe">
              <span className="h-px w-10 bg-taupe" aria-hidden />
              {brand.descriptor}
            </p>
            <p className="mt-5 max-w-xl text-4xl font-medium leading-snug md:text-5xl">{brand.slogan}</p>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-ivory/75">نقرأ المكان قبل أن نثبّت المادة.</p>
          </div>
          </Reveal>
          <Reveal delayMs={120}>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href="/contact?intent=quote" variant="inverse" className="w-full sm:w-auto">
              اطلب عرض سعر
            </Button>
            <Button href="/contact?intent=consult" variant="inverseOutline" className="w-full sm:w-auto">
              تواصل مع مستشار
            </Button>
          </div>
          </Reveal>
        </Container>

        <Container className="grid gap-12 py-14 md:grid-cols-2 md:py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          <Reveal className="md:col-span-2 lg:col-span-1">
            <div>
              <Logo size="lg" className="mix-blend-lighten" />
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/70">
                {brand.name} بيت لحلول الأرضيات. المادة قرار معماري، يُقرأ مع المساحة وطريقة استخدامها.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
          <nav aria-label="تذييل">
            <p className="text-xs text-taupe">تصفح</p>
            <ul className="mt-4 divide-y divide-ivory/10 border-y border-ivory/10">
              {items.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-4 py-3 text-ivory/85 transition-colors duration-200 hover:text-ivory"
                  >
                    <span className="font-latin w-6 text-xs text-taupe">{String(index + 1).padStart(2, "0")}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          </Reveal>

          <Reveal delayMs={140}>
          <div>
            <p className="text-xs text-taupe">تواصل</p>
            <dl className="mt-4 divide-y divide-ivory/10 border-y border-ivory/10">
              {contacts.map((item) => (
                <div key={item.key} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 py-3 text-sm">
                  <dt className="text-taupe">{item.label}</dt>
                  <dd className={item.latin ? "font-latin text-end" : undefined} dir={item.latin ? "ltr" : undefined}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-ivory/90 transition-colors duration-200 hover:text-ivory"
                        {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-ivory/90">{item.value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          </Reveal>
        </Container>

        <Container className="flex flex-col gap-2 border-t border-ivory/10 py-6 text-sm text-ivory/55 sm:flex-row sm:items-center sm:justify-between sm:pe-36">
          <p>
            © {year} {brand.name}. جميع الحقوق محفوظة.
          </p>
          <p className="font-latin tracking-[0.32em] text-taupe">Witaa</p>
        </Container>
      </footer>
      {whatsapp ? (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-5 left-5 z-30 inline-flex size-12 items-center justify-center rounded-full bg-accent text-ivory shadow-[var(--shadow)] transition-colors duration-200 hover:bg-accent-strong"
          aria-label="راسلنا على واتساب"
        >
          <WhatsAppIcon className="size-6" />
        </a>
      ) : null}
    </>
  );
}
