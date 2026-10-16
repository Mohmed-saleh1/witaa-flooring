import type { Metadata } from "next";
import { ProjectEditor } from "@/components/admin/editors";
import { listProductsAdmin, listSolutionsAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = { title: "مشروع جديد", robots: { index: false } };

export default async function NewProjectPage() {
  const [products, solutions] = await Promise.all([listProductsAdmin(), listSolutionsAdmin()]);
  return (
    <div>
      <h1 className="mb-8 text-3xl font-medium">مشروع جديد</h1>
      <ProjectEditor
        products={products.map((product) => ({ id: product.id, label: ar(product.name) }))}
        solutions={solutions.map((solution) => ({ id: solution.id, label: ar(solution.name) }))}
      />
    </div>
  );
}
