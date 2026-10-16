import Link from "next/link";
import { IconExternal, IconLogout } from "@/components/admin/icons";
import { AdminNav } from "@/components/admin/nav";
import { Logo } from "@/components/site/logo";

const utilityLink =
  "inline-flex min-h-11 flex-1 items-center gap-2.5 rounded-md px-3 text-sm text-taupe transition-colors hover:bg-white/5 hover:text-ivory lg:flex-none";

export function AdminShell({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)]">
      <aside className="flex flex-col bg-charcoal text-ivory lg:sticky lg:top-0 lg:h-svh lg:overflow-y-auto">
        <div className="h-1 bg-taupe" aria-hidden />
        <div className="px-5 pt-6 pb-4 lg:pt-7">
          <Link href="/admin" className="inline-flex rounded-md">
            <Logo tone="ivory" size="sm" />
          </Link>
          <p className="mt-3 truncate text-sm text-taupe">{name}</p>
        </div>
        <AdminNav />
        <div className="mt-1 flex flex-wrap gap-1 border-t border-white/10 px-3 py-3 lg:mt-auto lg:flex-col">
          <Link href="/" className={utilityLink}>
            <IconExternal />
            عرض الموقع
          </Link>
          <a href="/admin/logout" className={utilityLink}>
            <IconLogout />
            خروج
          </a>
        </div>
      </aside>
      <div className="min-w-0 px-5 py-8 md:px-10 lg:px-12 lg:py-10">{children}</div>
    </div>
  );
}
