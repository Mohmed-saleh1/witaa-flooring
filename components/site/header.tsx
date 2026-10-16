import Link from "next/link";
import { brand } from "@/content/site";
import { navItems } from "@/lib/labels";
import { Button } from "@/components/ui/button";
import { MobileNav } from "@/components/site/mobile-nav";
import { SearchDialog } from "@/components/site/search-dialog";

export function Header({ hasProjects }: { hasProjects: boolean }) {
  const items = navItems.map((item) =>
    item.href === "/projects" && !hasProjects ? { ...item, label: "تطبيقات وحلول" } : item,
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur relative">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/" className="min-w-fit">
          <span className="block text-2xl font-semibold leading-none">{brand.name}</span>
          <span className="mt-1 block text-xs text-muted">{brand.descriptor}</span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="التنقل الرئيسي">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-charcoal hover:text-accent">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <SearchDialog />
          <Button href="/contact?intent=quote" variant="accent" className="hidden sm:inline-flex">
            اطلب عرض سعر
          </Button>
          <MobileNav items={items} />
        </div>
      </div>
    </header>
  );
}
