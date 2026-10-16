import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/delete-button";
import { SolutionEditor } from "@/components/admin/editors";
import { deleteSolution } from "@/lib/actions/catalog";
import { getSolutionAdmin, listProductsAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = { title: "تعديل حل", robots: { index: false } };

export default async function EditSolutionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [solution, products] = await Promise.all([getSolutionAdmin(id), listProductsAdmin()]);
  if (!solution) notFound();

  return (
    <div>
      <h1 className="mb-8 text-3xl font-medium">تعديل {ar(solution.name)}</h1>
      <SolutionEditor
        solution={{
          id: solution.id,
          slug: solution.slug,
          name: solution.name,
          description: solution.description,
          requirements: solution.requirements,
          images: solution.images,
          sortOrder: solution.sortOrder,
          productIds: solution.productSolutions.map((link) => link.productId),
        }}
        products={products.map((product) => ({ id: product.id, label: ar(product.name) }))}
      />
      <div className="mt-6">
        <DeleteButton id={solution.id} action={deleteSolution} label="حذف الحل" />
      </div>
    </div>
  );
}
