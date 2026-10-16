import type { Metadata } from "next";
import { SolutionCard } from "@/components/catalog/cards";
import { Container, SectionLabel } from "@/components/ui/container";
import { getSolutions } from "@/lib/queries";

export const metadata: Metadata = {
  title: "الحلول",
  description: "حلول أرضيات للمنازل والمساجد والمكاتب والمنشآت الصحية والرياضية والضيافة.",
};

export default async function SolutionsPage() {
  const solutions = await getSolutions();
  return (
    <Container className="py-14 md:py-20">
      <SectionLabel>الحلول</SectionLabel>
      <h1 className="max-w-3xl text-4xl font-medium md:text-5xl">أين تُستخدم الأرضية</h1>
      <p className="mt-4 max-w-2xl text-muted">
        الحل هو المساحة أو الاستخدام، لا مجموعة شكلية. كل صفحة تشرح الاحتياج ثم تعرض المواد المرتبطة به.
      </p>
      <div className="mt-10">
        {solutions.map((solution) => (
          <SolutionCard key={solution.id} solution={solution} />
        ))}
      </div>
    </Container>
  );
}
