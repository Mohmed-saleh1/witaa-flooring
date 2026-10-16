import type { Metadata } from "next";
import Link from "next/link";
import { listProjectsAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = { title: "المشاريع", robots: { index: false } };

export default async function AdminProjectsPage() {
  const projects = await listProjectsAdmin();
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-medium">المشاريع</h1>
        <Link href="/admin/projects/new" className="inline-flex min-h-11 items-center rounded-md bg-charcoal px-4 text-sm text-ivory">
          مشروع جديد
        </Link>
      </div>
      <p className="mt-3 max-w-xl text-sm text-muted">لا تنشر إلا مشروعًا حقيقيًا تم توريده أو تنفيذه.</p>
      <ul className="mt-8 divide-y divide-border">
        {projects.map((project) => (
          <li key={project.id} className="py-4">
            <Link href={`/admin/projects/${project.id}`}>{ar(project.name)}</Link>
            <p className="text-sm text-muted">{project.published ? "منشور" : "غير منشور"}</p>
          </li>
        ))}
      </ul>
      {!projects.length ? <p className="mt-8 text-muted">لا توجد مشاريع. الموقع يعرض «تطبيقات وحلول» إلى أن يُنشر عمل حقيقي.</p> : null}
    </div>
  );
}
