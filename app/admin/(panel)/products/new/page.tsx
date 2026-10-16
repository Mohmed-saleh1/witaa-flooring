import type { Metadata } from "next";
import { ProductEditor } from "@/components/admin/editors";
import { listCategoriesAdmin, listSolutionsAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = { title: "منتج جديد", robots: { index: false } };

export default async function NewProductPage() {
  const [categories, solutions] = await Promise.all([listCategoriesAdmin(), listSolutionsAdmin()]);
  return (
    <div>
      <h1 className="mb-8 text-3xl font-medium">منتج جديد</h1>
      <ProductEditor
        categories={categories.map((category) => ({ id: category.id, label: ar(category.name) }))}
        solutions={solutions.map((solution) => ({ id: solution.id, label: ar(solution.name) }))}
      />
    </div>
  );
}
