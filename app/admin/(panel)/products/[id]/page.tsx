import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/delete-button";
import { ProductEditor } from "@/components/admin/editors";
import { deleteProduct } from "@/lib/actions/catalog";
import { getProductAdmin, listCategoriesAdmin, listSolutionsAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = { title: "تعديل منتج", robots: { index: false } };

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categories, solutions] = await Promise.all([
    getProductAdmin(id),
    listCategoriesAdmin(),
    listSolutionsAdmin(),
  ]);
  if (!product || !product.category) notFound();

  return (
    <div>
      <h1 className="mb-8 text-3xl font-medium">تعديل {ar(product.name)}</h1>
      <ProductEditor
        product={{
          id: product.id,
          slug: product.slug,
          categoryId: product.categoryId,
          name: product.name,
          description: product.description,
          material: product.material,
          applications: product.applications,
          specifications: product.specifications,
          sizes: product.sizes,
          colors: product.colors,
          images: product.images,
          priceSar: product.priceSar,
          availability: product.availability,
          featured: product.featured,
          published: product.published,
          solutionIds: product.productSolutions.map((link) => link.solutionId),
        }}
        categories={categories.map((category) => ({ id: category.id, label: ar(category.name) }))}
        solutions={solutions.map((solution) => ({ id: solution.id, label: ar(solution.name) }))}
      />
      <div className="mt-6">
        <DeleteButton id={product.id} action={deleteProduct} label="حذف المنتج" />
      </div>
    </div>
  );
}
