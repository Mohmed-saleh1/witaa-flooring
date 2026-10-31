import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/catalog/cards";
import { Container } from "@/components/ui/container";
import { EnterSequence } from "@/components/ui/enter-sequence";
import { FrameImage, MaterialFrame } from "@/components/ui/media";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";
import { toneForSlug } from "@/lib/types";

export function DetailHero({
  image,
  alt,
  slug,
  crumbs,
  kicker,
  title,
  lede,
  actions,
}: {
  image?: string | null;
  alt: string;
  slug: string;
  crumbs: Array<{ href?: string; label: string }>;
  kicker?: ReactNode;
  title: string;
  lede?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-charcoal text-ivory">
      <div className="detail-hero-bg absolute inset-0 overflow-hidden">
        {image ? (
          <FrameImage src={image} alt={alt} priority sizes="100vw" />
        ) : (
          <div className={cn("absolute inset-0", `tone-${toneForSlug(slug)}`)} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/65 to-charcoal/25" />
      </div>
      <Container className="relative z-10 flex min-h-[70vh] flex-col justify-end pb-24 pt-12 md:min-h-[78vh] md:pb-28">
        <EnterSequence>
          <Breadcrumbs items={crumbs} tone="inverse" />
          {kicker ? (
            <p className="flex items-center gap-3 text-sm text-ivory/80">
              <span className="h-px w-10 bg-ivory/70" aria-hidden />
              {kicker}
            </p>
          ) : null}
          <h1 className="mt-3 max-w-3xl text-4xl font-medium leading-tight md:text-6xl">{title}</h1>
          {lede ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ivory/85">{lede}</p> : null}
          {actions ? <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div> : null}
        </EnterSequence>
      </Container>
    </header>
  );
}

export function DetailFacts({ items }: { items: Array<{ label: string; value: ReactNode }> }) {
  if (!items.length) return null;
  const columns =
    items.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : items.length === 3 ? "sm:grid-cols-3" : items.length === 2 ? "sm:grid-cols-2" : "";

  return (
    <Container className="relative z-20 -mt-14 md:-mt-16">
      <dl className={cn("grid gap-px overflow-hidden rounded-lg border border-border bg-border shadow-[0_18px_40px_rgb(36_35_33/10%)]", columns)}>
        {items.map((item, index) => (
          <Reveal key={item.label} variant="in" delayMs={index * 70} className="bg-surface">
            <div className="px-5 py-5">
              <dt className="text-sm text-taupe">{item.label}</dt>
              <dd className="mt-1 text-lg font-medium leading-snug">{item.value}</dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </Container>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-sm text-accent">
      <span className="h-px w-10 bg-accent" aria-hidden />
      {children}
    </p>
  );
}

export function DetailBand({
  eyebrow,
  title,
  href,
  action,
  children,
  surface = false,
}: {
  eyebrow: string;
  title: string;
  href?: string;
  action?: string;
  children: ReactNode;
  surface?: boolean;
}) {
  return (
    <section className={surface ? "bg-surface py-16 md:py-24" : "border-t border-border py-16 md:py-24"}>
      <Container>
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-medium md:text-4xl">{title}</h2>
            {href && action ? (
              <Link href={href} className="link-accent text-sm text-accent">
                {action}
              </Link>
            ) : null}
          </div>
        </Reveal>
        <Reveal className="mt-10" delayMs={90}>
          {children}
        </Reveal>
      </Container>
    </section>
  );
}

export function DetailCta({
  kicker,
  title,
  body,
  actions,
  children,
}: {
  kicker: string;
  title: string;
  body: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id="request" className="scroll-mt-28 bg-charcoal py-16 text-ivory md:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <Reveal>
          <div>
            <p className="mb-4 flex items-center gap-3 text-sm text-taupe">
              <span className="h-px w-10 bg-taupe" aria-hidden />
              {kicker}
            </p>
            <h2 className="text-3xl font-medium md:text-4xl">{title}</h2>
            <p className="mt-4 leading-relaxed text-ivory/75">{body}</p>
            {actions ? <div className="mt-8 flex flex-col gap-3">{actions}</div> : null}
          </div>
        </Reveal>
        <Reveal delayMs={120}>{children}</Reveal>
      </Container>
    </section>
  );
}

export function ResourceCard({
  href,
  slug,
  image,
  kicker,
  title,
  body,
}: {
  href: string;
  slug: string;
  image?: string | null;
  kicker: string;
  title: string;
  body?: string;
}) {
  return (
    <Link href={href} className="group block">
      <MaterialFrame
        slug={slug}
        label={kicker}
        image={image}
        alt={title}
        className="card-lift frame-zoom min-h-56 rounded-lg shadow-[0_18px_40px_rgb(36_35_33/8%)]"
      />
      <h3 className="mt-4 text-xl font-medium transition-colors group-hover:text-accent">{title}</h3>
      {body ? <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p> : null}
    </Link>
  );
}
