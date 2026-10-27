import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products, solutions } from "@/db/schema";
import { updateInquiryStatus } from "@/lib/actions/catalog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { whatsappHref } from "@/lib/format";
import { intentLabels, statusLabels } from "@/lib/labels";
import { getInquiryAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";
import type { InquiryStatus } from "@/lib/types";

export const metadata: Metadata = { title: "طلب", robots: { index: false } };

const statusStyles: Record<InquiryStatus, string> = {
  new: "bg-[#efe2cc] text-warning",
  contacted: "bg-accent/10 text-accent-strong",
  closed: "bg-charcoal/5 text-muted",
};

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
  const received = new Intl.DateTimeFormat("ar", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
    numberingSystem: "latn",
  }).format(inquiry.createdAt);

  return (
    <article className="mx-auto max-w-3xl">
      <Link href={`/admin/inquiries?status=${inquiry.status}`} className="text-sm text-muted hover:text-charcoal">
        الطلبات
      </Link>

      <header className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-sm text-taupe">
            <span className="h-px w-8 bg-taupe" aria-hidden />
            {intentLabels[inquiry.intent]}
          </p>
          <h1 className="mt-3 text-3xl font-medium md:text-4xl">{inquiry.name}</h1>
          <p className="mt-2 text-sm text-muted">{received}</p>
        </div>
        <span className={cn("w-fit rounded-full px-3 py-1 text-sm", statusStyles[inquiry.status])}>
          {statusLabels[inquiry.status]}
        </span>
      </header>

      <dl className="mt-8 grid gap-3 sm:grid-cols-3">
        <Row label="الجوال" value={inquiry.phone} latin />
        <Row label="البريد" value={inquiry.email || "—"} latin={Boolean(inquiry.email)} />
        <Row label="المدينة" value={inquiry.city || "—"} />
      </dl>

      <section className="mt-3 rounded-lg border border-border bg-surface px-5 py-5 md:px-6">
        <h2 className="text-sm text-muted">الرسالة</h2>
        <p className="mt-2 whitespace-pre-wrap leading-relaxed">{inquiry.message?.trim() || "بدون رسالة"}</p>
      </section>

      {product || solution ? (
        <ul className="mt-3 overflow-hidden rounded-lg border border-border bg-surface">
          {product ? (
            <li className="flex items-center justify-between gap-4 px-5 py-4">
              <span className="text-sm text-muted">المادة</span>
              <Link href={`/products/${product.slug}`} className="text-sm hover:underline">
                {ar(product.name)}
              </Link>
            </li>
          ) : null}
          {solution ? (
            <li className="flex items-center justify-between gap-4 border-t border-border px-5 py-4">
              <span className="text-sm text-muted">الحل</span>
              <Link href={`/solutions/${solution.slug}`} className="text-sm hover:underline">
                {ar(solution.name)}
              </Link>
            </li>
          ) : null}
        </ul>
      ) : null}

      {whatsapp ? (
        <div className="mt-5">
          <Button href={whatsapp} className="w-fit">
            مراسلة العميل على واتساب
          </Button>
        </div>
      ) : null}

      <form action={updateInquiryStatus} className="mt-5 rounded-lg border border-border bg-surface p-5 md:p-6">
        <input type="hidden" name="id" value={inquiry.id} />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <label className="field min-w-0 flex-1">
            <span>تحديث الحالة</span>
            <select name="status" defaultValue={inquiry.status}>
              {(Object.keys(statusLabels) as InquiryStatus[]).map((status) => (
                <option key={status} value={status}>
                  {statusLabels[status]}
                </option>
              ))}
            </select>
          </label>
          <Button type="submit">حفظ</Button>
        </div>
      </form>
    </article>
  );
}

function Row({ label, value, latin = false }: { label: string; value: string; latin?: boolean }) {
  return (
    <div className="min-w-0 rounded-lg border border-border bg-surface px-4 py-4">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className={cn("mt-1 break-words", latin && "font-latin text-sm text-right")} dir={latin ? "ltr" : undefined}>
        {value}
      </dd>
    </div>
  );
}
