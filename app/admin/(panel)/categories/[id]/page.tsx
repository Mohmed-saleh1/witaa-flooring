import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { CategoryEditor } from "@/components/admin/editors";
import { DeleteButton } from "@/components/admin/delete-button";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { deleteCategory } from "@/lib/actions/catalog";
import { ar } from "@/lib/text";

export const metadata: Metadata = { title: "تعديل تصنيف", robots: { index: false } };

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = await db.query.categories.findFirst({ where: eq(categories.id, id) });
  if (!category) notFound();

  return (
    <div>
      <h1 className="mb-8 text-3xl font-medium">تعديل {ar(category.name)}</h1>
      <CategoryEditor category={category} />
      <div className="mt-6">
        <DeleteButton id={category.id} action={deleteCategory} label="حذف التصنيف" />
      </div>
    </div>
  );
}
