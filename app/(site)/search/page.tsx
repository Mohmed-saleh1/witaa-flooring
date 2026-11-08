import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Container, SectionLabel } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { features } from "@/content/site";
import { getPublishedProducts, getSolutions } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = {
  title: "بحث",
  robots: { index: false },
};

export default function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  return (
    <Suspense fallback={<Container className="py-16">جارٍ البحث…</Container>}>
      <SearchResults searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchResults({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const [products, solutions] = await Promise.all([getPublishedProducts(), getSolutions()]);
  const needle = query.toLowerCase();
  const productHits = needle
    ? products.filter((product) =>
        `${ar(product.name)} ${ar(product.description)} ${ar(product.material)} ${ar(product.category.name)}`
          .toLowerCase()
          .includes(needle),
      )
    : [];
  const solutionHits = needle && features.solutions
    ? solutions.filter((solution) => `${ar(solution.name)} ${ar(solution.description)}`.toLowerCase().includes(needle))
    : [];

  return (
    <Container className="py-14 md:py-20">
      <Reveal>
        <SectionLabel>بحث</SectionLabel>
        <h1 className="text-4xl font-medium">نتائج البحث</h1>
      </Reveal>
      <Reveal delayMs={80}>
      <form action="/search" className="field mt-6 max-w-xl">
        <label htmlFor="q">كلمة البحث</label>
        <input id="q" name="q" defaultValue={query} />
        <button type="submit" className="mt-3 min-h-12 w-fit rounded-md bg-charcoal px-5 text-ivory">
          بحث
        </button>
      </form>
      </Reveal>
      {!query ? <p className="mt-8 text-muted">اكتب اسم مادة أو مساحة.</p> : null}
      {query && !productHits.length && !solutionHits.length ? (
        <p className="mt-8 text-muted">لا توجد نتائج مطابقة. جرّب كلمة أقصر أو انتقل إلى المنتجات.</p>
      ) : null}
      {solutionHits.length ? (
        <Reveal className="mt-12">
          <section>
            <h2 className="text-2xl font-medium">الحلول</h2>
            <ul className="mt-4 space-y-3">
              {solutionHits.map((solution, index) => (
                <li key={solution.id}>
                  <Reveal delayMs={index * 50} variant="in">
                    <Link href={`/solutions/${solution.slug}`} className="text-lg hover:text-accent">
                      {ar(solution.name)}
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      ) : null}
      {productHits.length ? (
        <Reveal className="mt-12">
          <section>
            <h2 className="text-2xl font-medium">المنتجات</h2>
            <ul className="mt-4 space-y-3">
              {productHits.map((product, index) => (
                <li key={product.id}>
                  <Reveal delayMs={index * 50} variant="in">
                    <Link href={`/products/${product.slug}`} className="text-lg hover:text-accent">
                      {ar(product.name)}
                    </Link>
                    <p className="text-sm text-muted">{ar(product.category.name)}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      ) : null}
    </Container>
  );
}
