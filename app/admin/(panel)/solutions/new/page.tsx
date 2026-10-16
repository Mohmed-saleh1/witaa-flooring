import type { Metadata } from "next";
import { SolutionEditor } from "@/components/admin/editors";
import { listProductsAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = { title: "حل جديد", robots: { index: false } };

export default async function NewSolutionPage() {
  const products = await listProductsAdmin();
  return (
    <div>
      <h1 className="mb-8 text-3xl font-medium">حل جديد</h1>
      <SolutionEditor products={products.map((product) => ({ id: product.id, label: ar(product.name) }))} />
    </div>
  );
}
