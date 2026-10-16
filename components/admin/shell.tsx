import Link from "next/link";

const links = [
  { href: "/admin", label: "لوحة التحكم" },
  { href: "/admin/products", label: "المنتجات" },
  { href: "/admin/categories", label: "التصنيفات" },
  { href: "/admin/solutions", label: "الحلول" },
  { href: "/admin/projects", label: "المشاريع" },
  { href: "/admin/inquiries", label: "الطلبات" },
  { href: "/admin/settings", label: "الإعدادات" },
];

export function AdminShell({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-full lg:grid-cols-[15rem_1fr]">
      <aside className="bg-charcoal px-5 py-8 text-ivory">
        <p className="text-2xl font-semibold">وِطاء</p>
        <p className="mt-1 text-sm text-taupe">{name}</p>
        <nav className="mt-8 flex flex-col gap-1" aria-label="إدارة الموقع">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="min-h-11 rounded-md px-3 py-2 text-sm hover:bg-white/5">
              {link.label}
            </Link>
          ))}
        </nav>
        <a href="/admin/logout" className="mt-8 inline-flex min-h-11 items-center text-sm text-taupe">
          خروج
        </a>
        <Link href="/" className="mt-2 block text-sm text-taupe">
          عرض الموقع
        </Link>
      </aside>
      <div className="px-5 py-8 md:px-10">{children}</div>
    </div>
  );
}
