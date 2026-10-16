import type { Metadata } from "next";
import Link from "next/link";
import { listSolutionsAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = { title: "الحلول", robots: { index: false } };

export default async function AdminSolutionsPage() {
  const solutions = await listSolutionsAdmin();
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-medium">الحلول</h1>
        <Link href="/admin/solutions/new" className="inline-flex min-h-11 items-center rounded-md bg-charcoal px-4 text-sm text-ivory">
          حل جديد
        </Link>
      </div>
      <ul className="mt-8 divide-y divide-border">
        {solutions.map((solution) => (
          <li key={solution.id} className="py-4">
            <Link href={`/admin/solutions/${solution.id}`}>{ar(solution.name)}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
