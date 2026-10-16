import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/catalog/cards";
import { Container, SectionLabel } from "@/components/ui/container";
import { getPublishedProjects, getSolutions } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = {
  title: "المشاريع",
  description: "مشاريع وِطاء المنفذة، أو تطبيقات الحلول حين لا توجد أعمال منشورة بعد.",
};

export default async function ProjectsPage() {
  const [projects, solutions] = await Promise.all([getPublishedProjects(), getSolutions()]);

  if (!projects.length) {
    return (
      <Container className="py-14 md:py-20">
        <SectionLabel>تطبيقات وحلول</SectionLabel>
        <h1 className="max-w-3xl text-4xl font-medium md:text-5xl">مساحات نجهّز لها الأرضية</h1>
        <p className="mt-4 max-w-2xl text-muted">
          لا ننشر مشروعًا قبل أن يكون عملًا حقيقيًا. إلى أن تُضاف المشاريع، هذه الصفحات تشرح المساحات والمواد المناسبة لها.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {solutions.map((solution) => (
            <Link key={solution.id} href={`/solutions/${solution.slug}`} className="rounded-lg bg-surface p-6">
              <h2 className="text-2xl font-medium">{ar(solution.name)}</h2>
              <p className="mt-3 text-sm text-muted">{ar(solution.description)}</p>
            </Link>
          ))}
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-14 md:py-20">
      <SectionLabel>المشاريع</SectionLabel>
      <h1 className="text-4xl font-medium md:text-5xl">أعمال نُفذت</h1>
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Container>
  );
}
