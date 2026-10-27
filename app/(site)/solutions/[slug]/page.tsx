import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SolutionView } from "@/components/catalog/solution-view";
import { getPublishedProducts, getSettings, getSolutionBySlug, getSolutions } from "@/lib/queries";
import { ar } from "@/lib/text";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const solution = await getSolutionBySlug(slug);
  if (!solution) return { title: "غير موجود" };
  return { title: ar(solution.name), description: ar(solution.description) };
}

export default function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="px-5 py-20 text-muted">جارٍ عرض الحل…</div>}>
      <SolutionBody params={params} />
    </Suspense>
  );
}

async function SolutionBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = await getSolutionBySlug(slug);
  if (!solution) notFound();

  const [catalog, solutions, settings] = await Promise.all([
    getPublishedProducts(),
    getSolutions(),
    getSettings(),
  ]);
  const products = catalog.filter((product) => product.solutions.some((item) => item.id === solution.id));
  const others = solutions.filter((item) => item.id !== solution.id);

  return <SolutionView solution={solution} products={products} others={others} settings={settings} />;
}
