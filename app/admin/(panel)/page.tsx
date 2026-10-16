import type { Metadata } from "next";
import Link from "next/link";
import {
  IconChevron,
  IconInquiries,
  IconProducts,
  IconProjects,
  IconSolutions,
} from "@/components/admin/icons";
import { requireAdmin } from "@/lib/auth";
import { cn } from "@/lib/cn";
import { intentLabels, statusLabels } from "@/lib/labels";
import { adminOverview } from "@/lib/queries";
import type { InquiryStatus } from "@/lib/types";

export const metadata: Metadata = { title: "لوحة التحكم", robots: { index: false } };

const statusStyles: Record<InquiryStatus, string> = {
  new: "bg-[#efe2cc] text-warning",
  contacted: "bg-accent/10 text-accent-strong",
  closed: "bg-charcoal/5 text-muted",
};

export default async function AdminHome() {
  const [admin, overview] = await Promise.all([requireAdmin(), adminOverview()]);
  const today = new Intl.DateTimeFormat("ar", {
    weekday: "long",
    day: "numeric",
    month: "long",
    numberingSystem: "latn",
  }).format(new Date());

  const cards = [
    {
      href: "/admin/products",
      label: "المنتجات",
      value: overview.products,
      hint: unpublishedHint(overview.draftProducts, "كل المنتجات منشورة"),
      icon: <IconProducts />,
      emphasis: false,
    },
    {
      href: "/admin/solutions",
      label: "الحلول",
      value: overview.solutions,
      hint: "تظهر في الموقع",
      icon: <IconSolutions />,
      emphasis: false,
    },
    {
      href: "/admin/inquiries",
      label: "طلبات جديدة",
      value: overview.newInquiries,
      hint: inquiryHint(overview.newInquiries),
      icon: <IconInquiries />,
      emphasis: overview.newInquiries > 0,
    },
    {
      href: "/admin/projects",
      label: "المشاريع",
      value: overview.projects,
      hint: unpublishedHint(overview.draftProjects, "كل المشاريع منشورة"),
      icon: <IconProjects />,
      emphasis: false,
    },
  ];

  const actions = [
    { href: "/admin/products/new", label: "منتج جديد", detail: "أضف قطعة إلى الكتالوج" },
    { href: "/admin/solutions/new", label: "حل جديد", detail: "مساحة أو استخدام" },
    { href: "/admin/projects/new", label: "مشروع جديد", detail: "عمل منفّذ" },
    { href: "/admin/categories/new", label: "تصنيف جديد", detail: "مجموعة مواد" },
  ];

  const readiness = [
    { href: "/admin/categories", label: "التصنيفات", value: overview.categories, warn: false },
    { href: "/admin/products", label: "مسودات المنتجات", value: overview.draftProducts, warn: true },
    { href: "/admin/projects", label: "مسودات المشاريع", value: overview.draftProjects, warn: true },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <section className="relative overflow-hidden rounded-lg bg-charcoal text-ivory">
        <div className="pointer-events-none absolute -top-20 start-0 size-64 rounded-full bg-accent/35 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute inset-4 border border-ivory/15 md:inset-5" aria-hidden />
        <div className="relative flex flex-col justify-between gap-8 px-8 py-10 sm:flex-row sm:items-end md:px-12 md:py-14">
          <div className="min-w-0">
            <p className="flex items-center gap-3 text-sm text-taupe">
              <span className="h-px w-8 bg-taupe" aria-hidden />
              لوحة التحكم
            </p>
            <h1 className="mt-4 text-3xl font-medium md:text-4xl">مرحبًا، {admin.name}</h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory/75">
              الكتالوج، والطلبات التي يتركها الزوار، وإعدادات التواصل.
            </p>
          </div>
          <p className="text-sm text-taupe">{today}</p>
        </div>
      </section>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className={cn(
              "group flex flex-col rounded-lg border bg-surface p-5 transition-colors",
              card.emphasis ? "border-[#c4a574] bg-[#fbf6ee] hover:border-[#b08958]" : "border-border hover:border-[#b7ab9c]",
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className={cn(
                  "grid size-10 place-items-center rounded-md",
                  card.emphasis ? "bg-[#efe2cc] text-warning" : "bg-background text-accent",
                )}
              >
                {card.icon}
              </span>
              <IconChevron className="text-taupe transition-colors group-hover:text-charcoal" />
            </div>
            <p className="font-latin mt-6 text-4xl leading-none font-medium tracking-tight">{card.value}</p>
            <p className="mt-4 text-sm">{card.label}</p>
            <p className="mt-1 text-sm text-muted">{card.hint}</p>
          </Link>
        ))}
      </div>

      <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(16rem,20rem)]">
        <section className="overflow-hidden rounded-lg border border-border bg-surface">
          <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
            <h2 className="text-lg font-medium">أحدث الطلبات</h2>
            <Link href="/admin/inquiries" className="text-sm text-muted hover:text-charcoal">
              كل الطلبات
            </Link>
          </div>
          {overview.recentInquiries.length ? (
            <ul className="divide-y divide-border">
              {overview.recentInquiries.map((inquiry) => (
                <li key={inquiry.id}>
                  <Link
                    href={`/admin/inquiries/${inquiry.id}`}
                    className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-background"
                  >
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 truncate">
                        {inquiry.status === "new" ? <span className="size-1.5 shrink-0 rounded-full bg-warning" aria-hidden /> : null}
                        {inquiry.name}
                      </p>
                      <p className="mt-0.5 text-sm text-muted">{intentLabels[inquiry.intent]}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <span className={cn("rounded-full px-2.5 py-0.5 text-xs whitespace-nowrap", statusStyles[inquiry.status])}>
                        {statusLabels[inquiry.status]}
                      </span>
                      <time dateTime={inquiry.createdAt.toISOString()} className="text-xs text-taupe">
                        {formatWhen(inquiry.createdAt)}
                      </time>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-12 text-sm text-muted">لا توجد طلبات بعد. ستظهر هنا رسائل الزوار.</p>
          )}
        </section>

        <div className="grid gap-4">
          <section className="rounded-lg border border-border bg-surface">
            <div className="border-b border-border px-5 py-4">
              <h2 className="text-lg font-medium">إضافة سريعة</h2>
            </div>
            <ul className="p-2">
              {actions.map((action) => (
                <li key={action.href}>
                  <Link
                    href={action.href}
                    className="flex min-h-14 items-center justify-between gap-3 rounded-md px-3 transition-colors hover:bg-background"
                  >
                    <span>
                      <span className="block text-sm">{action.label}</span>
                      <span className="block text-xs text-muted">{action.detail}</span>
                    </span>
                    <IconChevron className="text-taupe" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-lg border border-border bg-surface">
            <div className="border-b border-border px-5 py-4">
              <h2 className="text-lg font-medium">جاهزية النشر</h2>
            </div>
            <ul className="divide-y divide-border">
              {readiness.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-14 items-center justify-between gap-4 px-5 transition-colors hover:bg-background"
                  >
                    <span className="text-sm text-muted">{item.label}</span>
                    <span className={cn("font-latin text-lg", item.warn && item.value > 0 && "text-warning")}>{item.value}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

function unpublishedHint(count: number, publishedLabel: string) {
  if (count === 0) return publishedLabel;
  if (count === 1) return "مسودة واحدة";
  if (count === 2) return "مسودتان";
  return `${count} مسودات`;
}

function inquiryHint(count: number) {
  if (count === 0) return "لا طلبات جديدة";
  if (count === 1) return "طلب بانتظار المتابعة";
  if (count === 2) return "طلبان بانتظار المتابعة";
  return `${count} طلبات بانتظار المتابعة`;
}

function formatWhen(date: Date) {
  return new Intl.DateTimeFormat("ar", {
    day: "numeric",
    month: "short",
    numberingSystem: "latn",
  }).format(date);
}
