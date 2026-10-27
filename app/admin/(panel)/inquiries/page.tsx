import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { IconChevron, IconInquiries } from "@/components/admin/icons";
import { cn } from "@/lib/cn";
import { intentLabels, statusLabels } from "@/lib/labels";
import { listInquiriesAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";
import type { InquiryStatus } from "@/lib/types";

export const metadata: Metadata = { title: "الطلبات", robots: { index: false } };

const statusStyles: Record<InquiryStatus, string> = {
  new: "bg-[#efe2cc] text-warning",
  contacted: "bg-accent/10 text-accent-strong",
  closed: "bg-charcoal/5 text-muted",
};

const statuses = Object.keys(statusLabels) as InquiryStatus[];

const statusHints: Record<InquiryStatus, string> = {
  new: "بانتظار المتابعة",
  contacted: "تم الرد على العميل",
  closed: "اكتملت المتابعة",
};

export default function InquiriesPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  return (
    <Suspense fallback={<InquiriesFallback />}>
      <InquiryList searchParams={searchParams} />
    </Suspense>
  );
}

async function InquiryList({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const inquiries = await listInquiriesAdmin();
  const current = isStatus(status) ? status : undefined;
  const visible = current ? inquiries.filter((inquiry) => inquiry.status === current) : inquiries;
  const counts: Record<InquiryStatus, number> = { new: 0, contacted: 0, closed: 0 };
  for (const inquiry of inquiries) counts[inquiry.status] += 1;
  const groups = groupByDay(visible);

  return (
    <div className="mx-auto max-w-6xl">
      <header className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-sm text-taupe">
            <span className="h-px w-8 bg-taupe" aria-hidden />
            صندوق الوارد
          </p>
          <h1 className="mt-3 text-3xl font-medium md:text-4xl">الطلبات</h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            رسائل الزوار حول الشراء، وعروض الأسعار، والعينات، والاستشارة.
          </p>
        </div>
        <div className="shrink-0 sm:text-end">
          <p className="font-latin text-3xl leading-none font-medium">{inquiries.length}</p>
          <p className="mt-2 text-sm text-muted">إجمالي الطلبات</p>
        </div>
      </header>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {statuses.map((key) => {
          const selected = current === key;
          const emphasized = key === "new" && counts.new > 0 && !selected;
          return (
            <Link
              key={key}
              href={selected ? "/admin/inquiries" : `/admin/inquiries?status=${key}`}
              aria-current={selected ? "true" : undefined}
              className={cn(
                "rounded-lg border p-5 transition-colors",
                selected && "border-charcoal bg-surface",
                emphasized && "border-[#c4a574] bg-[#fbf6ee] hover:border-[#b08958]",
                !selected && !emphasized && "border-border bg-surface hover:border-[#b7ab9c]",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span className={cn("rounded-full px-2.5 py-0.5 text-xs", statusStyles[key])}>{statusLabels[key]}</span>
                {selected ? <span className="text-xs text-muted">إلغاء التصفية</span> : null}
              </div>
              <p className="font-latin mt-4 text-3xl leading-none font-medium tracking-tight">{counts[key]}</p>
              <p className="mt-3 text-sm text-muted">{statusHints[key]}</p>
            </Link>
          );
        })}
      </div>

      <section className="mt-5 overflow-hidden rounded-lg border border-border bg-surface">
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
          <h2 className="text-lg font-medium">{current ? statusLabels[current] : "كل الطلبات"}</h2>
          <p className="font-latin text-sm text-taupe">{visible.length}</p>
        </div>

        {groups.length ? (
          groups.map((group) => (
            <div key={group.key}>
              <h3 className="border-b border-border bg-background/70 px-5 py-2 text-xs text-taupe">{group.label}</h3>
              <ul className="divide-y divide-border">
                {group.items.map((inquiry) => (
                  <li key={inquiry.id}>
                    <Link
                      href={`/admin/inquiries/${inquiry.id}`}
                      className="group relative flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-background sm:flex-row sm:items-center sm:justify-between"
                    >
                      {inquiry.status === "new" ? (
                        <span className="absolute inset-y-0 start-0 w-0.5 bg-warning" aria-hidden />
                      ) : null}
                      <div className="min-w-0">
                        <p className="flex items-center gap-2">
                          {inquiry.status === "new" ? (
                            <span className="size-1.5 shrink-0 rounded-full bg-warning" aria-hidden />
                          ) : null}
                          <span className="truncate">{inquiry.name}</span>
                        </p>
                        <p className="mt-1 line-clamp-1 text-sm text-muted">
                          {inquiry.message?.trim() || "بدون رسالة"}
                        </p>
                        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-taupe">
                          <span className="rounded-full border border-border px-2 py-0.5 text-muted">
                            {intentLabels[inquiry.intent]}
                          </span>
                          {inquiry.city ? <MetaItem>{inquiry.city}</MetaItem> : null}
                          <MetaItem latin>{inquiry.phone}</MetaItem>
                          {inquiry.product ? <MetaItem>{ar(inquiry.product.name)}</MetaItem> : null}
                          {inquiry.solution ? <MetaItem>{ar(inquiry.solution.name)}</MetaItem> : null}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3 sm:ps-4">
                        <div className="flex flex-col items-start gap-1.5 sm:items-end">
                          <span className={cn("rounded-full px-2.5 py-0.5 text-xs whitespace-nowrap", statusStyles[inquiry.status])}>
                            {statusLabels[inquiry.status]}
                          </span>
                          <time dateTime={inquiry.createdAt.toISOString()} className="text-xs text-taupe">
                            {formatTime(inquiry.createdAt)}
                          </time>
                        </div>
                        <IconChevron className="text-taupe transition-colors group-hover:text-charcoal" />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <div className="px-5 py-16 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-md bg-background text-accent">
              <IconInquiries />
            </span>
            <p className="mt-4 text-sm text-muted">
              {current ? "لا توجد طلبات في هذا التصنيف." : "لا توجد طلبات بعد. ستظهر هنا رسائل الزوار."}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

function InquiriesFallback() {
  return (
    <div className="mx-auto max-w-6xl">
      <p className="text-sm text-muted">جارٍ تحميل الطلبات…</p>
    </div>
  );
}

type InquiryRow = Awaited<ReturnType<typeof listInquiriesAdmin>>[number];

function groupByDay(inquiries: InquiryRow[]) {
  const groups: { key: string; label: string; items: InquiryRow[] }[] = [];
  for (const inquiry of inquiries) {
    const key = dayKey(inquiry.createdAt);
    const last = groups.at(-1);
    if (last?.key === key) last.items.push(inquiry);
    else groups.push({ key, label: dayLabel(inquiry.createdAt), items: [inquiry] });
  }
  return groups;
}

function dayKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

function dayLabel(date: Date) {
  const diff = dayDiff(date);
  if (diff === 0) return "اليوم";
  if (diff === 1) return "أمس";
  return new Intl.DateTimeFormat("ar", {
    weekday: "long",
    day: "numeric",
    month: "long",
    numberingSystem: "latn",
  }).format(date);
}

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("ar", {
    hour: "numeric",
    minute: "2-digit",
    numberingSystem: "latn",
  }).format(date);
}

function dayDiff(date: Date) {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round((startOfToday.getTime() - start.getTime()) / 86_400_000);
}

function isStatus(value: string | undefined): value is InquiryStatus {
  return value === "new" || value === "contacted" || value === "closed";
}

function MetaItem({ children, latin = false }: { children: React.ReactNode; latin?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="text-border" aria-hidden>
        ·
      </span>
      <span className={latin ? "font-latin" : undefined} dir={latin ? "ltr" : undefined}>
        {children}
      </span>
    </span>
  );
}
