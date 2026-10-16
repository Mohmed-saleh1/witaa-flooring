"use server";

import { updateTag } from "next/cache";
import { and, eq, ne } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/db";
import {
  categories,
  inquiries,
  productSolutions,
  products,
  projectProducts,
  projectSolutions,
  projects,
  settings,
  solutions,
} from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { localized } from "@/lib/text";
import {
  categoryInputSchema,
  colorList,
  imageList,
  parsePrice,
  productInputSchema,
  projectInputSchema,
  requirementList,
  settingsInputSchema,
  solutionInputSchema,
  specList,
  textList,
} from "@/lib/validators";

function fail(message: string) {
  return { ok: false as const, message };
}

async function slugTaken(slug: string, ignore?: { table: "products" | "categories"; id?: string }) {
  const product = await db.query.products.findFirst({ where: eq(products.slug, slug) });
  const category = await db.query.categories.findFirst({ where: eq(categories.slug, slug) });
  if (ignore?.table === "products" && product?.id === ignore.id) {
    return Boolean(category);
  }
  if (ignore?.table === "categories" && category?.id === ignore.id) {
    return Boolean(product);
  }
  return Boolean(product || category);
}

export async function saveProduct(input: unknown) {
  await requireAdmin();
  const parsed = productInputSchema.safeParse(input);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "تحقق من بيانات المنتج");

  const data = parsed.data;
  if (await slugTaken(data.slug, { table: "products", id: data.id })) {
    return fail("هذا المسار مستخدم لتصنيف أو منتج آخر.");
  }

  const category = await db.query.categories.findFirst({ where: eq(categories.id, data.categoryId) });
  if (!category) return fail("اختر تصنيفًا.");

  const values = {
    slug: data.slug,
    categoryId: data.categoryId,
    name: localized(data.name),
    description: localized(data.description),
    material: localized(data.material),
    applications: textList(data.applications),
    specifications: specList(data.specifications),
    sizes: textList(data.sizes),
    colors: colorList(data.colors),
    images: imageList(data.images, data.name),
    priceSar: parsePrice(data.priceSar),
    availability: data.availability,
    featured: data.featured,
    published: data.published,
    updatedAt: new Date(),
  };

  let id = data.id;
  if (id) {
    const existing = await db.query.products.findFirst({ where: eq(products.id, id) });
    if (!existing) return fail("المنتج غير موجود.");
    await db.update(products).set(values).where(eq(products.id, id));
    await db.delete(productSolutions).where(eq(productSolutions.productId, id));
    updateTag(`product:${existing.slug}`);
  } else {
    const inserted = await db.insert(products).values(values).returning({ id: products.id });
    id = inserted[0]?.id;
  }

  if (!id) return fail("تعذر حفظ المنتج.");

  if (data.solutionIds.length) {
    await db.insert(productSolutions).values(data.solutionIds.map((solutionId) => ({ productId: id!, solutionId })));
  }

  if (data.featured) {
    await db.update(products).set({ featured: false }).where(and(eq(products.featured, true), ne(products.id, id)));
    await db.update(products).set({ featured: true }).where(eq(products.id, id));
  }

  updateTag("products");
  updateTag(`product:${data.slug}`);
  updateTag("categories");
  updateTag("solutions");
  redirect("/admin/products");
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  const existing = await db.query.products.findFirst({ where: eq(products.id, id) });
  if (!existing) return fail("المنتج غير موجود.");
  await db.delete(products).where(eq(products.id, id));
  updateTag("products");
  updateTag(`product:${existing.slug}`);
  redirect("/admin/products");
}

export async function saveCategory(input: unknown) {
  await requireAdmin();
  const parsed = categoryInputSchema.safeParse(input);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "تحقق من التصنيف");
  const data = parsed.data;
  if (await slugTaken(data.slug, { table: "categories", id: data.id })) {
    return fail("هذا المسار مستخدم لتصنيف أو منتج آخر.");
  }

  const values = {
    slug: data.slug,
    name: localized(data.name),
    description: localized(data.description),
    image: data.image || null,
    sortOrder: data.sortOrder,
  };

  if (data.id) {
    const existing = await db.query.categories.findFirst({ where: eq(categories.id, data.id) });
    if (!existing) return fail("التصنيف غير موجود.");
    await db.update(categories).set(values).where(eq(categories.id, data.id));
    updateTag(`category:${existing.slug}`);
  } else {
    await db.insert(categories).values(values);
  }

  updateTag("categories");
  updateTag(`category:${data.slug}`);
  updateTag("products");
  redirect("/admin/categories");
}

export async function deleteCategory(id: string) {
  await requireAdmin();
  const linked = await db.query.products.findFirst({ where: eq(products.categoryId, id) });
  if (linked) return fail("لا يمكن حذف تصنيف مرتبط بمنتجات.");
  const existing = await db.query.categories.findFirst({ where: eq(categories.id, id) });
  if (!existing) return fail("التصنيف غير موجود.");
  await db.delete(categories).where(eq(categories.id, id));
  updateTag("categories");
  updateTag(`category:${existing.slug}`);
  redirect("/admin/categories");
}

export async function saveSolution(input: unknown) {
  await requireAdmin();
  const parsed = solutionInputSchema.safeParse(input);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "تحقق من الحل");
  const data = parsed.data;
  const clash = await db.query.solutions.findFirst({ where: eq(solutions.slug, data.slug) });
  if (clash && clash.id !== data.id) return fail("هذا المسار مستخدم لحل آخر.");

  const values = {
    slug: data.slug,
    name: localized(data.name),
    description: localized(data.description),
    requirements: requirementList(data.requirements),
    images: imageList(data.images, data.name),
    sortOrder: data.sortOrder,
  };

  let id = data.id;
  if (id) {
    const existing = await db.query.solutions.findFirst({ where: eq(solutions.id, id) });
    if (!existing) return fail("الحل غير موجود.");
    await db.update(solutions).set(values).where(eq(solutions.id, id));
    await db.delete(productSolutions).where(eq(productSolutions.solutionId, id));
    updateTag(`solution:${existing.slug}`);
  } else {
    const inserted = await db.insert(solutions).values(values).returning({ id: solutions.id });
    id = inserted[0]?.id;
  }

  if (!id) return fail("تعذر حفظ الحل.");
  if (data.productIds.length) {
    await db.insert(productSolutions).values(data.productIds.map((productId) => ({ productId, solutionId: id! })));
  }

  updateTag("solutions");
  updateTag("products");
  updateTag(`solution:${data.slug}`);
  redirect("/admin/solutions");
}

export async function deleteSolution(id: string) {
  await requireAdmin();
  const existing = await db.query.solutions.findFirst({ where: eq(solutions.id, id) });
  if (!existing) return fail("الحل غير موجود.");
  await db.delete(solutions).where(eq(solutions.id, id));
  updateTag("solutions");
  updateTag("products");
  updateTag(`solution:${existing.slug}`);
  redirect("/admin/solutions");
}

export async function saveProject(input: unknown) {
  await requireAdmin();
  const parsed = projectInputSchema.safeParse(input);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "تحقق من المشروع");
  const data = parsed.data;
  const clash = await db.query.projects.findFirst({ where: eq(projects.slug, data.slug) });
  if (clash && clash.id !== data.id) return fail("هذا المسار مستخدم لمشروع آخر.");

  const values = {
    slug: data.slug,
    name: localized(data.name),
    description: localized(data.description),
    location: localized(data.location),
    projectType: localized(data.projectType),
    images: imageList(data.images, data.name),
    published: data.published,
    updatedAt: new Date(),
  };

  let id = data.id;
  if (id) {
    const existing = await db.query.projects.findFirst({ where: eq(projects.id, id) });
    if (!existing) return fail("المشروع غير موجود.");
    await db.update(projects).set(values).where(eq(projects.id, id));
    await db.delete(projectProducts).where(eq(projectProducts.projectId, id));
    await db.delete(projectSolutions).where(eq(projectSolutions.projectId, id));
    updateTag(`project:${existing.slug}`);
  } else {
    const inserted = await db.insert(projects).values(values).returning({ id: projects.id });
    id = inserted[0]?.id;
  }

  if (!id) return fail("تعذر حفظ المشروع.");
  if (data.productIds.length) {
    await db.insert(projectProducts).values(data.productIds.map((productId) => ({ projectId: id!, productId })));
  }
  if (data.solutionIds.length) {
    await db.insert(projectSolutions).values(data.solutionIds.map((solutionId) => ({ projectId: id!, solutionId })));
  }

  updateTag("projects");
  updateTag(`project:${data.slug}`);
  redirect("/admin/projects");
}

export async function deleteProject(id: string) {
  await requireAdmin();
  const existing = await db.query.projects.findFirst({ where: eq(projects.id, id) });
  if (!existing) return fail("المشروع غير موجود.");
  await db.delete(projects).where(eq(projects.id, id));
  updateTag("projects");
  updateTag(`project:${existing.slug}`);
  redirect("/admin/projects");
}

export async function updateInquiryStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || (status !== "new" && status !== "contacted" && status !== "closed")) return;
  await db.update(inquiries).set({ status }).where(eq(inquiries.id, id));
  redirect(`/admin/inquiries/${id}`);
}

export async function saveSettings(input: unknown) {
  await requireAdmin();
  const parsed = settingsInputSchema.safeParse(input);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "تحقق من الإعدادات");
  const data = parsed.data;
  await db
    .insert(settings)
    .values({
      id: 1,
      whatsappNumber: data.whatsappNumber.replace(/[^\d]/g, ""),
      contactEmail: data.contactEmail,
      contactPhone: data.contactPhone,
      deliveryNote: localized(data.deliveryNote),
      address: localized(data.address),
    })
    .onConflictDoUpdate({
      target: settings.id,
      set: {
        whatsappNumber: data.whatsappNumber.replace(/[^\d]/g, ""),
        contactEmail: data.contactEmail,
        contactPhone: data.contactPhone,
        deliveryNote: localized(data.deliveryNote),
        address: localized(data.address),
      },
    });
  updateTag("settings");
  redirect("/admin/settings");
}
