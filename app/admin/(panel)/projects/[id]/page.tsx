import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/delete-button";
import { ProjectEditor } from "@/components/admin/editors";
import { deleteProject } from "@/lib/actions/catalog";
import { getProjectAdmin, listProductsAdmin, listSolutionsAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = { title: "تعديل مشروع", robots: { index: false } };

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [project, products, solutions] = await Promise.all([
    getProjectAdmin(id),
    listProductsAdmin(),
    listSolutionsAdmin(),
  ]);
  if (!project) notFound();

  return (
    <div>
      <h1 className="mb-8 text-3xl font-medium">تعديل {ar(project.name)}</h1>
      <ProjectEditor
        project={{
          id: project.id,
          slug: project.slug,
          name: project.name,
          description: project.description,
          location: project.location,
          projectType: project.projectType,
          images: project.images,
          published: project.published,
          productIds: project.projectProducts.map((link) => link.productId),
          solutionIds: project.projectSolutions.map((link) => link.solutionId),
        }}
        products={products.map((product) => ({ id: product.id, label: ar(product.name) }))}
        solutions={solutions.map((solution) => ({ id: solution.id, label: ar(solution.name) }))}
      />
      <div className="mt-6">
        <DeleteButton id={project.id} action={deleteProject} label="حذف المشروع" />
      </div>
    </div>
  );
}
