"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconCategories,
  IconDashboard,
  IconInquiries,
  IconProducts,
  IconProjects,
  IconSettings,
  IconSolutions,
} from "@/components/admin/icons";
import { cn } from "@/lib/cn";

const links = [
  { href: "/admin", label: "لوحة التحكم", icon: IconDashboard, exact: true },
  { href: "/admin/products", label: "المنتجات", icon: IconProducts },
  { href: "/admin/categories", label: "التصنيفات", icon: IconCategories },
  { href: "/admin/solutions", label: "الحلول", icon: IconSolutions },
  { href: "/admin/projects", label: "المشاريع", icon: IconProjects },
  { href: "/admin/inquiries", label: "الطلبات", icon: IconInquiries },
  { href: "/admin/settings", label: "الإعدادات", icon: IconSettings },
];

function isCurrent(pathname: string, href: string, exact?: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav
      className="flex gap-1 overflow-x-auto px-3 pb-2 lg:flex-col lg:overflow-visible lg:px-3 lg:pb-4"
      aria-label="إدارة الموقع"
    >
      {links.map((link) => {
        const active = isCurrent(pathname, link.href, link.exact);
        const Icon = link.icon;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex min-h-11 shrink-0 items-center gap-2.5 rounded-md px-3 text-sm whitespace-nowrap transition-colors lg:w-full",
              active ? "bg-white/10 text-ivory" : "text-ivory/75 hover:bg-white/5 hover:text-ivory",
            )}
          >
            {active ? (
              <span className="absolute inset-y-2.5 start-0 hidden w-0.5 rounded-full bg-ivory/80 lg:block" aria-hidden />
            ) : null}
            <Icon />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
