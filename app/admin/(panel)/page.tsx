import type { Metadata } from "next";
import Link from "next/link";
import { adminCounts } from "@/lib/queries";

export const metadata: Metadata = { title: "لوحة التحكم", robots: { index: false } };

export default async function AdminHome() {
  const counts = await adminCounts();
  const cards = [
    { href: "/admin/products", label: "المنتجات", value: counts.products },
    { href: "/admin/solutions", label: "الحلول", value: counts.solutions },
    { href: "/admin/inquiries", label: "طلبات جديدة", value: counts.newInquiries },
    { href: "/admin/projects", label: "المشاريع", value: counts.projects },
  ];

  return (
    <div>
      <h1 className="text-3xl font-medium">لوحة التحكم</h1>
      <p className="mt-2 text-muted">الكتالوج، والطلبات التي يتركها الزوار، وإعدادات التواصل.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="rounded-lg border border-border bg-surface p-6">
            <p className="text-sm text-muted">{card.label}</p>
            <p className="font-latin mt-2 text-4xl">{card.value}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
