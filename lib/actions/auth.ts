"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { sessionCookie, signSession } from "@/lib/auth";
import { verifyPassword } from "@/lib/password";
import { loginSchema } from "@/lib/validators";

export type LoginState = { message: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { message: "تحقق من البريد وكلمة المرور." };
  }

  const user = await db.query.adminUsers.findFirst({
    where: eq(adminUsers.email, parsed.data.email.toLowerCase()),
  });

  if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
    return { message: "بيانات الدخول غير صحيحة." };
  }

  const token = await signSession(user.id);
  const cookieStore = await cookies();
  cookieStore.set(sessionCookie, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect("/admin");
}
