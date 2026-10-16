"use client";

export default function SiteError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-5 py-24">
      <h1 className="text-3xl font-medium">تعذر عرض الصفحة</h1>
      <p className="mt-3 text-muted">حاول مرة أخرى. إذا استمر التعطل، تواصل معنا مباشرة.</p>
      <button type="button" onClick={reset} className="mt-6 min-h-12 rounded-md bg-charcoal px-5 text-ivory">
        إعادة المحاولة
      </button>
    </div>
  );
}
