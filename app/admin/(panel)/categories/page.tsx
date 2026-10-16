import type { Metadata } from "next";
import Link from "next/link";
import { listCategoriesAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = { title: "التصنيفات", robots: { index: false } };

export default async function CategoriesPage() {
  const categories = await listCategoriesAdmin();
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-medium">التصنيفات</h1>
        <Link href="/admin/categories/new" className="inline-flex min-h-11 items-center rounded-md bg-charcoal px-4 text-sm text-ivory">
          تصنيف جديد
        </Link>
      </div>
      <ul className="mt-8 divide-y divide-border">
        {categories.map((category) => (
          <li key={category.id} className="py-4">
            <Link href={`/admin/categories/${category.id}`}>{ar(category.name)}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
