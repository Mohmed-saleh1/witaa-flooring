import { cacheLife, cacheTag } from "next/cache";
import { and, asc, count, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import {
  categories,
  inquiries,
  products,
  projects,
  settings,
  solutions,
} from "@/db/schema";
import { catalogGallery, catalogPhoto } from "@/content/photos";
import { localized } from "@/lib/text";
import type {
  PublicCategory,
  PublicProduct,
  PublicProject,
  PublicSettings,
  PublicSolution,
} from "@/lib/types";

function toCategory(row: typeof categories.$inferSelect): PublicCategory {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    image: catalogPhoto(row.slug, row.image),
    sortOrder: row.sortOrder,
  };
}

export async function getCategories() {
  "use cache";
  cacheTag("categories");
  cacheLife("hours");
  const rows = await db.select().from(categories).orderBy(asc(categories.sortOrder), asc(categories.slug));
  return rows.map(toCategory);
}

export async function getCategoryBySlug(slug: string) {
  "use cache";
  cacheTag("categories", `category:${slug}`);
  cacheLife("hours");
  const row = await db.query.categories.findFirst({ where: eq(categories.slug, slug) });
  return row ? toCategory(row) : null;
}

export async function getSolutions() {
  "use cache";
  cacheTag("solutions");
  cacheLife("hours");
  const rows = await db.query.solutions.findMany({
    orderBy: [asc(solutions.sortOrder), asc(solutions.slug)],
  });
  return rows.map(toSolution);
}

export async function getSolutionBySlug(slug: string) {
  "use cache";
  cacheTag("solutions", `solution:${slug}`);
  cacheLife("hours");
  const row = await db.query.solutions.findFirst({ where: eq(solutions.slug, slug) });
  return row ? toSolution(row) : null;
}

function toSolution(row: typeof solutions.$inferSelect): PublicSolution {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    requirements: row.requirements,
    images: catalogGallery(row.slug, row.images),
    sortOrder: row.sortOrder,
  };
}

export async function getPublishedProducts() {
  "use cache";
  cacheTag("products", "categories", "solutions");
  cacheLife("hours");
  const rows = await db.query.products.findMany({
    where: eq(products.published, true),
    with: {
      category: true,
      productSolutions: { with: { solution: true } },
    },
    orderBy: [desc(products.featured), desc(products.updatedAt)],
  });
  return rows.map(toProduct);
}

export async function getPublishedProduct(slug: string) {
  "use cache";
  cacheTag("products", `product:${slug}`);
  cacheLife("hours");
  const row = await db.query.products.findFirst({
    where: and(eq(products.slug, slug), eq(products.published, true)),
    with: {
      category: true,
      productSolutions: { with: { solution: true } },
    },
  });
  return row?.category ? toProduct(row) : null;
}

export async function getFeaturedProduct() {
  "use cache";
  cacheTag("products");
  cacheLife("hours");
  const row = await db.query.products.findFirst({
    where: and(eq(products.published, true), eq(products.featured, true)),
    with: {
      category: true,
      productSolutions: { with: { solution: true } },
    },
    orderBy: [desc(products.updatedAt)],
  });
  return row?.category ? toProduct(row) : null;
}

function toProduct(
  row: typeof products.$inferSelect & {
    category: typeof categories.$inferSelect;
    productSolutions: Array<{ solution: typeof solutions.$inferSelect }>;
  },
): PublicProduct {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    material: row.material,
    specifications: row.specifications,
    sizes: row.sizes,
    colors: row.colors,
    images: catalogGallery(row.category.slug, row.images),
    applications: row.applications,
    priceSar: row.priceSar,
    availability: row.availability,
    featured: row.featured,
    category: toCategory(row.category),
    solutions: row.productSolutions
      .map((link) => link.solution)
      .filter(Boolean)
      .map((solution) => ({
        id: solution.id,
        slug: solution.slug,
        name: solution.name,
        description: solution.description,
        image: catalogGallery(solution.slug, solution.images)[0]?.src ?? null,
      })),
  };
}

export async function getPublishedProjects() {
  "use cache";
  cacheTag("projects");
  cacheLife("hours");
  const rows = await db.query.projects.findMany({
    where: eq(projects.published, true),
    with: {
      projectProducts: { with: { product: { with: { category: true } } } },
      projectSolutions: { with: { solution: true } },
    },
    orderBy: [desc(projects.updatedAt)],
  });
  return rows.map(toProject);
}

export async function getPublishedProject(slug: string) {
  "use cache";
  cacheTag("projects", `project:${slug}`);
  cacheLife("hours");
  const row = await db.query.projects.findFirst({
    where: and(eq(projects.slug, slug), eq(projects.published, true)),
    with: {
      projectProducts: { with: { product: { with: { category: true } } } },
      projectSolutions: { with: { solution: true } },
    },
  });
  return row ? toProject(row) : null;
}

function toProject(
  row: typeof projects.$inferSelect & {
    projectProducts: Array<{
      product: typeof products.$inferSelect & { category: typeof categories.$inferSelect | null };
    }>;
    projectSolutions: Array<{ solution: typeof solutions.$inferSelect }>;
  },
): PublicProject {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    location: row.location,
    projectType: row.projectType,
    images: row.images,
    products: row.projectProducts
      .map((link) => link.product)
      .filter((product) => product.published)
      .map((product) => ({
        id: product.id,
        slug: product.slug,
        name: product.name,
        image: catalogGallery(product.category?.slug ?? product.slug, product.images)[0]?.src ?? null,
      })),
    solutions: row.projectSolutions.map((link) => ({
      id: link.solution.id,
      slug: link.solution.slug,
      name: link.solution.name,
      description: link.solution.description,
      image: catalogGallery(link.solution.slug, link.solution.images)[0]?.src ?? null,
    })),
  };
}

export async function getSettings(): Promise<PublicSettings> {
  "use cache";
  cacheTag("settings");
  cacheLife("hours");
  const row = await db.query.settings.findFirst({ where: eq(settings.id, 1) });
  return {
    whatsappNumber: row?.whatsappNumber || process.env.WHATSAPP_NUMBER || "",
    contactEmail: row?.contactEmail || "",
    contactPhone: row?.contactPhone || "",
    deliveryNote:
      row?.deliveryNote ??
      localized("نوضّح نطاق التوصيل عند تأكيد الطلب، بحسب المدينة ونوع المادة."),
    address: row?.address ?? localized("المملكة العربية السعودية"),
  };
}

export async function listCategoriesAdmin() {
  const [rows, counts] = await Promise.all([
    db.select().from(categories).orderBy(asc(categories.sortOrder), asc(categories.slug)),
    db
      .select({ categoryId: products.categoryId, value: count() })
      .from(products)
      .groupBy(products.categoryId),
  ]);
  const totals = new Map(counts.map((row) => [row.categoryId, Number(row.value)]));
  return rows.map((row) => ({
    ...row,
    productCount: totals.get(row.id) ?? 0,
  }));
}

export async function listProductsAdmin() {
  return db.query.products.findMany({
    with: { category: true, productSolutions: true },
    orderBy: [desc(products.updatedAt)],
  });
}

export async function getProductAdmin(id: string) {
  return db.query.products.findFirst({
    where: eq(products.id, id),
    with: { category: true, productSolutions: true },
  });
}

export async function listSolutionsAdmin() {
  return db.query.solutions.findMany({
    with: { productSolutions: true },
    orderBy: [asc(solutions.sortOrder)],
  });
}

export async function getSolutionAdmin(id: string) {
  return db.query.solutions.findFirst({
    where: eq(solutions.id, id),
    with: { productSolutions: true },
  });
}

export async function listProjectsAdmin() {
  return db.query.projects.findMany({
    with: { projectProducts: true, projectSolutions: true },
    orderBy: [desc(projects.updatedAt)],
  });
}

export async function getProjectAdmin(id: string) {
  return db.query.projects.findFirst({
    where: eq(projects.id, id),
    with: { projectProducts: true, projectSolutions: true },
  });
}

export async function listInquiriesAdmin() {
  return db.query.inquiries.findMany({
    orderBy: [desc(inquiries.createdAt)],
    with: { product: true, solution: true },
  });
}

export async function getInquiryAdmin(id: string) {
  return db.query.inquiries.findFirst({ where: eq(inquiries.id, id) });
}

export async function getSettingsAdmin() {
  return db.query.settings.findFirst({ where: eq(settings.id, 1) });
}

function countValue(rows: { value: unknown }[]) {
  return Number(rows[0]?.value ?? 0);
}

export async function adminOverview() {
  const [
    productCount,
    solutionCount,
    newInquiries,
    projectCount,
    categoryCount,
    draftProducts,
    draftProjects,
    recentInquiries,
  ] = await Promise.all([
    db.select({ value: count() }).from(products),
    db.select({ value: count() }).from(solutions),
    db.select({ value: count() }).from(inquiries).where(eq(inquiries.status, "new")),
    db.select({ value: count() }).from(projects),
    db.select({ value: count() }).from(categories),
    db.select({ value: count() }).from(products).where(eq(products.published, false)),
    db.select({ value: count() }).from(projects).where(eq(projects.published, false)),
    db
      .select({
        id: inquiries.id,
        name: inquiries.name,
        intent: inquiries.intent,
        status: inquiries.status,
        createdAt: inquiries.createdAt,
      })
      .from(inquiries)
      .orderBy(desc(inquiries.createdAt))
      .limit(6),
  ]);

  return {
    products: countValue(productCount),
    solutions: countValue(solutionCount),
    newInquiries: countValue(newInquiries),
    projects: countValue(projectCount),
    categories: countValue(categoryCount),
    draftProducts: countValue(draftProducts),
    draftProjects: countValue(draftProjects),
    recentInquiries,
  };
}
