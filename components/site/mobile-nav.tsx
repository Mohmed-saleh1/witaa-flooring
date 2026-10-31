"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function MobileNav({ items }: { items: ReadonlyArray<{ href: string; label: string }> }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">{open ? "إغلاق القائمة" : "فتح القائمة"}</span>
        <span aria-hidden className="flex w-4 flex-col gap-1">
          <span className="h-px bg-charcoal" />
          <span className="h-px bg-charcoal" />
          <span className="h-px bg-charcoal" />
        </span>
      </button>
      {open ? (
        <div id="mobile-nav" className="absolute inset-x-0 top-full border-b border-border bg-surface px-5 py-6">
          <nav className="flex flex-col gap-1" aria-label="تنقل الجوال">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="min-h-11 py-2 text-lg"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button href="/contact?intent=quote" variant="accent" className="mt-4 w-full">
            اطلب عرض سعر
          </Button>
        </div>
      ) : null}
    </div>
  );
}
