"use client";

import { useEffect, useRef, useState } from "react";
import { features } from "@/content/site";

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border text-sm"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        بحث
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--overlay)] px-5 pt-24" role="presentation">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="بحث"
            className="w-full max-w-xl rounded-lg bg-surface p-6 shadow-[var(--shadow)]"
          >
            <form action="/search" className="field">
              <label htmlFor="site-search">{features.solutions ? "ابحث في المنتجات والحلول" : "ابحث في المنتجات"}</label>
              <input id="site-search" ref={inputRef} name="q" placeholder="باركيه، مسجد، عيادة…" />
              <div className="mt-4 flex gap-3">
                <button type="submit" className="min-h-12 rounded-md bg-charcoal px-5 text-ivory">
                  بحث
                </button>
                <button type="button" className="min-h-12 px-3" onClick={() => setOpen(false)}>
                  إغلاق
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
