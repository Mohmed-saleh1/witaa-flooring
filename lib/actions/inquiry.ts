"use server";

import { eq } from "drizzle-orm";
import { db } from "@/db";
import { inquiries, products, solutions } from "@/db/schema";
import { inquirySchema } from "@/lib/validators";
import type { InquiryIntent } from "@/lib/types";

export type InquiryState = {
  ok: boolean;
  message: string;
};

export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const parsed = inquirySchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email") ?? "",
    city: String(formData.get("city") ?? ""),
    message: String(formData.get("message") ?? ""),
    intent: formData.get("intent"),
    productId: String(formData.get("productId") ?? ""),
    solutionId: String(formData.get("solutionId") ?? ""),
    website: String(formData.get("website") ?? ""),
  });

  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "تحقق من البيانات" };
  }

  if (parsed.data.website) {
    return { ok: true, message: "وصلنا طلبك. سيتواصل معك فريق وِطاء." };
  }

  const productId = parsed.data.productId || null;
  const solutionId = parsed.data.solutionId || null;

  if (productId) {
    const product = await db.query.products.findFirst({ where: eq(products.id, productId) });
    if (!product) return { ok: false, message: "المادة غير متاحة." };
  }

  if (solutionId) {
    const solution = await db.query.solutions.findFirst({ where: eq(solutions.id, solutionId) });
    if (!solution) return { ok: false, message: "الحل غير متاح." };
  }

  await db.insert(inquiries).values({
    name: parsed.data.name,
    phone: parsed.data.phone,
    email: parsed.data.email || null,
    city: parsed.data.city || null,
    message: parsed.data.message || null,
    intent: parsed.data.intent as InquiryIntent,
    productId,
    solutionId,
    status: "new",
  });

  return { ok: true, message: "وصلنا طلبك. سيتواصل معك فريق وِطاء." };
}
