import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectView } from "@/components/catalog/project-view";
import { getPublishedProject, getSettings } from "@/lib/queries";
import { ar } from "@/lib/text";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProject(slug);
  if (!project) return { title: "غير موجود" };
  return { title: ar(project.name), description: ar(project.description) };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [project, settings] = await Promise.all([getPublishedProject(slug), getSettings()]);
  if (!project) notFound();

  return <ProjectView project={project} settings={settings} />;
}
