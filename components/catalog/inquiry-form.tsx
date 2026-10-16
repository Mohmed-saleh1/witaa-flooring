"use client";

import { useActionState } from "react";
import { submitInquiry, type InquiryState } from "@/lib/actions/inquiry";
import { intentLabels } from "@/lib/labels";
import { cn } from "@/lib/cn";
import type { InquiryIntent } from "@/lib/types";

const initial: InquiryState = { ok: false, message: "" };

export function InquiryForm({
  intent = "consult",
  productId,
  solutionId,
  title = "أرسل بياناتك",
  intro = "اكتب وسيلة التواصل، وسنعود إليك. لا يتم الدفع داخل الموقع.",
  className,
  columns = false,
  showIntent = true,
  messagePlaceholder = "المساحة، الاستخدام، أو أي ملاحظة",
}: {
  intent?: InquiryIntent;
  productId?: string;
  solutionId?: string;
  title?: string;
  intro?: string;
  className?: string;
  columns?: boolean;
  showIntent?: boolean;
  messagePlaceholder?: string;
}) {
  const [state, action, pending] = useActionState(submitInquiry, initial);
  const frame = cn("rounded-lg border border-border bg-surface p-6 md:p-8", className);

  if (state.ok) {
    return (
      <div className={frame} role="status">
        <h2 className="text-xl font-medium">{title}</h2>
        <p className="mt-4 text-lg leading-relaxed text-success">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className={frame}>
      <h2 className="text-xl font-medium">{title}</h2>
      <p className="mt-2 text-sm text-muted">{intro}</p>
      <div className={cn("mt-6 grid gap-4", columns && "sm:grid-cols-2")}>
        <label className="field">
          <span>الاسم</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label className="field">
          <span>الجوال</span>
          <input name="phone" required autoComplete="tel" inputMode="tel" dir="ltr" className="font-latin text-right" />
        </label>
        <label className="field">
          <span>البريد، إن رغبت</span>
          <input name="email" type="email" autoComplete="email" dir="ltr" className="font-latin text-right" />
        </label>
        <label className="field">
          <span>المدينة</span>
          <input name="city" autoComplete="address-level2" />
        </label>
        {showIntent ? (
          <label className={cn("field", columns && "sm:col-span-2")}>
            <span>نوع الطلب</span>
            <select name="intent" defaultValue={intent}>
              {(Object.keys(intentLabels) as InquiryIntent[]).map((key) => (
                <option key={key} value={key}>
                  {intentLabels[key]}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <input type="hidden" name="intent" value={intent} />
        )}
        <label className={cn("field", columns && "sm:col-span-2")}>
          <span>تفاصيل الطلب</span>
          <textarea name="message" placeholder={messagePlaceholder} />
        </label>
        <input type="hidden" name="productId" value={productId ?? ""} />
        <input type="hidden" name="solutionId" value={solutionId ?? ""} />
        <label className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          الموقع
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        {state.message ? (
          <p className={cn("text-sm text-error", columns && "sm:col-span-2")} role="alert">
            {state.message}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={pending}
          className={cn(
            "min-h-12 w-full rounded-md bg-charcoal px-5 text-sm font-medium text-ivory transition-colors hover:bg-[#3a3835] disabled:opacity-60",
            columns && "sm:col-span-2",
          )}
        >
          {pending ? "جارٍ الإرسال…" : "أرسل بياناتك وسنتواصل معك"}
        </button>
      </div>
    </form>
  );
}
