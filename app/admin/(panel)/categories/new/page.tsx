import type { Metadata } from "next";
import { CategoryEditor } from "@/components/admin/editors";

export const metadata: Metadata = { title: "تصنيف جديد", robots: { index: false } };

export default function NewCategoryPage() {
  return (
    <div>
      <h1 className="mb-8 text-3xl font-medium">تصنيف جديد</h1>
      <CategoryEditor />
    </div>
  );
}
