"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/lib/actions/auth";
import { Logo } from "@/components/site/logo";

const initial: LoginState = { message: "" };

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, initial);

  return (
    <main className="flex min-h-full flex-1 items-center justify-center px-5 py-16">
      <form action={action} className="w-full max-w-md rounded-lg border border-border bg-surface p-8">
        <Logo />
        <h1 className="mt-4 text-3xl font-medium">دخول الإدارة</h1>
        <div className="mt-8 grid gap-4">
          <label className="field">
            <span>البريد</span>
            <input name="email" type="email" required autoComplete="username" dir="ltr" className="font-latin text-right" />
          </label>
          <label className="field">
            <span>كلمة المرور</span>
            <input name="password" type="password" required autoComplete="current-password" dir="ltr" />
          </label>
          {state.message ? (
            <p className="text-sm text-error" role="alert">
              {state.message}
            </p>
          ) : null}
          <button type="submit" disabled={pending} className="min-h-12 rounded-md bg-charcoal text-ivory">
            {pending ? "جارٍ الدخول…" : "دخول"}
          </button>
        </div>
      </form>
    </main>
  );
}
