import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { intentLabels, statusLabels } from "@/lib/labels";
import { listInquiriesAdmin } from "@/lib/queries";
import type { InquiryStatus } from "@/lib/types";

export const metadata: Metadata = { title: "الطلبات", robots: { index: false } };

export default function InquiriesPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  return (
    <Suspense fallback={<p>جارٍ تحميل الطلبات…</p>}>
      <InquiryList searchParams={searchParams} />
    </Suspense>
  );
}

async function InquiryList({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const inquiries = await listInquiriesAdmin();
  const current = isStatus(status) ? status : undefined;
  const visible = current ? inquiries.filter((inquiry) => inquiry.status === current) : inquiries;

  return (
    <div>
      <h1 className="text-3xl font-medium">الطلبات</h1>
      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/admin/inquiries" aria-current={!current ? "true" : undefined}>
          الكل
        </Link>
        {(Object.keys(statusLabels) as InquiryStatus[]).map((key) => (
          <Link key={key} href={`/admin/inquiries?status=${key}`} aria-current={current === key ? "true" : undefined}>
            {statusLabels[key]}
          </Link>
        ))}
      </div>
      <ul className="mt-8 divide-y divide-border">
        {visible.map((inquiry) => (
          <li key={inquiry.id} className="py-4">
            <Link href={`/admin/inquiries/${inquiry.id}`} className="text-lg">
              {inquiry.name}
            </Link>
            <p className="text-sm text-muted">
              {intentLabels[inquiry.intent]} · {statusLabels[inquiry.status]} · <span className="font-latin">{inquiry.phone}</span>
            </p>
          </li>
        ))}
      </ul>
      {!visible.length ? <p className="mt-8 text-muted">لا توجد طلبات في هذا التصنيف.</p> : null}
    </div>
  );
}

function isStatus(value: string | undefined): value is InquiryStatus {
  return value === "new" || value === "contacted" || value === "closed";
}
