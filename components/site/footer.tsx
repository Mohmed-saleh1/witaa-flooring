import Link from "next/link";
import { brand } from "@/content/site";
import { whatsappHref } from "@/lib/format";
import { navItems } from "@/lib/labels";
import { ar } from "@/lib/text";
import type { PublicSettings } from "@/lib/types";
import { Container } from "@/components/ui/container";

export function Footer({ settings, hasProjects }: { settings: PublicSettings; hasProjects: boolean }) {
  const whatsapp = whatsappHref(settings.whatsappNumber, ["مرحبًا وِطاء، أود الاستفسار عن حلول الأرضيات."]);
  const items = navItems.map((item) =>
    item.href === "/projects" && !hasProjects ? { ...item, label: "تطبيقات وحلول" } : item,
  );

  return (
    <>
      <footer className="mt-auto bg-charcoal text-ivory">
        <Container className="grid gap-12 py-16 md:grid-cols-3 md:py-24">
          <div>
            <p className="text-3xl font-semibold">{brand.name}</p>
            <p className="mt-2 text-sm text-taupe">{brand.descriptor}</p>
            <p className="mt-6 max-w-xs text-lg text-ivory/90">{brand.slogan}</p>
          </div>
          <nav aria-label="تذييل" className="flex flex-col gap-2">
            {items.map((item) => (
              <Link key={item.href} href={item.href} className="text-ivory/85 hover:text-ivory">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="text-sm text-ivory/85">
            <p>{ar(settings.address)}</p>
            {settings.contactPhone ? (
              <p className="font-latin mt-3" dir="ltr">
                <a href={`tel:${settings.contactPhone}`}>{settings.contactPhone}</a>
              </p>
            ) : null}
            {settings.contactEmail ? (
              <p className="font-latin mt-1">
                <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
              </p>
            ) : null}
            {whatsapp ? (
              <p className="mt-4">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  واتساب
                </a>
              </p>
            ) : null}
            <p className="mt-6 text-taupe">{brand.slogan}</p>
          </div>
        </Container>
      </footer>
      {whatsapp ? (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-5 left-5 z-30 inline-flex min-h-12 items-center rounded-md bg-accent px-4 text-sm text-ivory shadow-[var(--shadow)]"
        >
          واتساب
        </a>
      ) : null}
    </>
  );
}
