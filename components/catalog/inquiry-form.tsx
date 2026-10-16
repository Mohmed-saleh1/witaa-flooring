"use client";

import { useActionState } from "react";
import { submitInquiry, type InquiryState } from "@/lib/actions/inquiry";
import { intentLabels } from "@/lib/labels";
import type { InquiryIntent } from "@/lib/types";

const initial: InquiryState = { ok: false, message: "" };

export function InquiryForm({
  intent = "consult",
  productId,
  solutionId,
  title = "أرسل بياناتك",
  intro = "اكتب وسيلة التواصل، وسنعود إليك. لا يتم الدفع داخل الموقع.",
}: {
  intent?: InquiryIntent;
  productId?: string;
  solutionId?: string;
  title?: string;
  intro?: string;
}) {
  const [state, action, pending] = useActionState(submitInquiry, initial);

  if (state.ok) {
    return (
      <div className="rounded-lg border border-border bg-surface p-6" role="status">
        <h2 className="text-xl font-medium">{title}</h2>
        <p className="mt-3 text-success">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="rounded-lg border border-border bg-surface p-6">
      <h2 className="text-xl font-medium">{title}</h2>
      <p className="mt-2 text-sm text-muted">{intro}</p>
      <div className="mt-6 grid gap-4">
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
        <label className="field">
          <span>نوع الطلب</span>
          <select name="intent" defaultValue={intent}>
            {(Object.keys(intentLabels) as InquiryIntent[]).map((key) => (
              <option key={key} value={key}>
                {intentLabels[key]}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>تفاصيل الطلب</span>
          <textarea name="message" placeholder="المساحة، الاستخدام، أو أي ملاحظة" />
        </label>
        <input type="hidden" name="productId" value={productId ?? ""} />
        <input type="hidden" name="solutionId" value={solutionId ?? ""} />
        <label className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          الموقع
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        {state.message ? (
          <p className="text-sm text-error" role="alert">
            {state.message}
          </p>
        ) : null}
        <button type="submit" disabled={pending} className="min-h-12 rounded-md bg-charcoal px-5 text-ivory disabled:opacity-60">
          {pending ? "جارٍ الإرسال…" : "أرسل بياناتك وسنتواصل معك"}
        </button>
      </div>
    </form>
  );
}
