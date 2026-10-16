import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products, solutions } from "@/db/schema";
import { updateInquiryStatus } from "@/lib/actions/catalog";
import { whatsappHref } from "@/lib/format";
import { intentLabels, statusLabels } from "@/lib/labels";
import { getInquiryAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";
import type { InquiryStatus } from "@/lib/types";

export const metadata: Metadata = { title: "طلب", robots: { index: false } };

export default async function InquiryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const inquiry = await getInquiryAdmin(id);
  if (!inquiry) notFound();

  const product = inquiry.productId
    ? await db.query.products.findFirst({ where: eq(products.id, inquiry.productId) })
    : null;
  const solution = inquiry.solutionId
    ? await db.query.solutions.findFirst({ where: eq(solutions.id, inquiry.solutionId) })
    : null;
  const whatsapp = whatsappHref(inquiry.phone, [`مرحبًا ${inquiry.name}، بخصوص طلبك من وِطاء.`]);

  return (
    <article className="max-w-2xl">
      <h1 className="text-3xl font-medium">{inquiry.name}</h1>
      <dl className="mt-8 space-y-3">
        <Row label="الجوال" value={inquiry.phone} latin />
        <Row label="البريد" value={inquiry.email || "—"} latin />
        <Row label="المدينة" value={inquiry.city || "—"} />
        <Row label="النوع" value={intentLabels[inquiry.intent]} />
        <Row label="الحالة" value={statusLabels[inquiry.status]} />
        <Row label="الرسالة" value={inquiry.message || "—"} />
      </dl>
      {product ? (
        <p className="mt-4">
          المادة: <Link href={`/products/${product.slug}`}>{ar(product.name)}</Link>
        </p>
      ) : null}
      {solution ? (
        <p className="mt-2">
          الحل: <Link href={`/solutions/${solution.slug}`}>{ar(solution.name)}</Link>
        </p>
      ) : null}
      {whatsapp ? (
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center text-accent">
          مراسلة العميل على واتساب
        </a>
      ) : null}
      <form action={updateInquiryStatus} className="mt-8 flex flex-wrap items-end gap-3">
        <input type="hidden" name="id" value={inquiry.id} />
        <label className="field">
          <span>تحديث الحالة</span>
          <select name="status" defaultValue={inquiry.status}>
            {(Object.keys(statusLabels) as InquiryStatus[]).map((status) => (
              <option key={status} value={status}>
                {statusLabels[status]}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="min-h-12 rounded-md bg-charcoal px-5 text-ivory">
          حفظ
        </button>
      </form>
    </article>
  );
}

function Row({ label, value, latin = false }: { label: string; value: string; latin?: boolean }) {
  return (
    <div>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className={latin ? "font-latin" : undefined}>{value}</dd>
    </div>
  );
}
