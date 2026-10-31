import type { Metadata } from "next";
import { ProjectCard } from "@/components/catalog/cards";
import { Container, SectionLabel } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { getPublishedProjects } from "@/lib/queries";

export const metadata: Metadata = {
  title: "المشاريع",
  description: "أعمال وِطاء المنفذة في المنازل والمساجد والمكاتب والمنشآت الصحية والرياضية والحدائق.",
};

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <Container className="py-14 md:py-20">
      <Reveal>
        <SectionLabel>المشاريع</SectionLabel>
        <h1 className="text-4xl font-medium md:text-5xl">أعمال نُفذت</h1>
      </Reveal>
      {projects.length ? (
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.id} delayMs={(index % 2) * 90}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="mt-8 text-muted">ستظهر الأعمال هنا عند نشرها.</p>
      )}
    </Container>
  );
}
