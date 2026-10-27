import { relations } from "drizzle-orm";
import {
  boolean,
  integer,
  jsonb,
  numeric,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import type {
  Availability,
  ColorOption,
  GalleryImage,
  InquiryIntent,
  InquiryStatus,
  Localized,
  Requirement,
  Spec,
} from "../lib/types";

export const categories = pgTable("categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  name: jsonb("name").$type<Localized>().notNull(),
  description: jsonb("description").$type<Localized>().notNull(),
  image: text("image"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const products = pgTable("products", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  categoryId: uuid("category_id")
    .notNull()
    .references(() => categories.id, { onDelete: "restrict" }),
  name: jsonb("name").$type<Localized>().notNull(),
  description: jsonb("description").$type<Localized>().notNull(),
  material: jsonb("material").$type<Localized>().notNull(),
  specifications: jsonb("specifications").$type<Spec[]>().notNull().default([]),
  sizes: jsonb("sizes").$type<Localized[]>().notNull().default([]),
  colors: jsonb("colors").$type<ColorOption[]>().notNull().default([]),
  images: jsonb("images").$type<GalleryImage[]>().notNull().default([]),
  applications: jsonb("applications").$type<Localized[]>().notNull().default([]),
  priceSar: numeric("price_sar", { precision: 12, scale: 2 }),
  availability: text("availability").$type<Availability>().notNull().default("on_request"),
  featured: boolean("featured").notNull().default(false),
  published: boolean("published").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const solutions = pgTable("solutions", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  name: jsonb("name").$type<Localized>().notNull(),
  description: jsonb("description").$type<Localized>().notNull(),
  requirements: jsonb("requirements").$type<Requirement[]>().notNull().default([]),
  images: jsonb("images").$type<GalleryImage[]>().notNull().default([]),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const productSolutions = pgTable(
  "product_solutions",
  {
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    solutionId: uuid("solution_id")
      .notNull()
      .references(() => solutions.id, { onDelete: "cascade" }),
  },
  (table) => [primaryKey({ columns: [table.productId, table.solutionId] })],
);

export const projects = pgTable("projects", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  name: jsonb("name").$type<Localized>().notNull(),
  description: jsonb("description").$type<Localized>().notNull(),
  location: jsonb("location").$type<Localized>().notNull(),
  projectType: jsonb("project_type").$type<Localized>().notNull(),
  images: jsonb("images").$type<GalleryImage[]>().notNull().default([]),
  published: boolean("published").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const projectProducts = pgTable(
  "project_products",
  {
    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
  },
  (table) => [primaryKey({ columns: [table.projectId, table.productId] })],
);

export const projectSolutions = pgTable(
  "project_solutions",
  {
    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    solutionId: uuid("solution_id")
      .notNull()
      .references(() => solutions.id, { onDelete: "cascade" }),
  },
  (table) => [primaryKey({ columns: [table.projectId, table.solutionId] })],
);

export const inquiries = pgTable("inquiries", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  city: text("city"),
  message: text("message"),
  intent: text("intent").$type<InquiryIntent>().notNull(),
  productId: uuid("product_id").references(() => products.id, { onDelete: "set null" }),
  solutionId: uuid("solution_id").references(() => solutions.id, { onDelete: "set null" }),
  status: text("status").$type<InquiryStatus>().notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const adminUsers = pgTable("admin_users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const settings = pgTable("settings", {
  id: integer("id").primaryKey(),
  whatsappNumber: text("whatsapp_number").notNull().default(""),
  contactEmail: text("contact_email").notNull().default(""),
  contactPhone: text("contact_phone").notNull().default(""),
  deliveryNote: jsonb("delivery_note").$type<Localized>().notNull(),
  address: jsonb("address").$type<Localized>().notNull(),
});

export const categoriesRelations = relations(categories, ({ many }) => ({
  products: many(products),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  category: one(categories, {
    fields: [products.categoryId],
    references: [categories.id],
  }),
  productSolutions: many(productSolutions),
  projectProducts: many(projectProducts),
}));

export const solutionsRelations = relations(solutions, ({ many }) => ({
  productSolutions: many(productSolutions),
  projectSolutions: many(projectSolutions),
}));

export const productSolutionsRelations = relations(productSolutions, ({ one }) => ({
  product: one(products, {
    fields: [productSolutions.productId],
    references: [products.id],
  }),
  solution: one(solutions, {
    fields: [productSolutions.solutionId],
    references: [solutions.id],
  }),
}));

export const projectsRelations = relations(projects, ({ many }) => ({
  projectProducts: many(projectProducts),
  projectSolutions: many(projectSolutions),
}));

export const projectProductsRelations = relations(projectProducts, ({ one }) => ({
  project: one(projects, {
    fields: [projectProducts.projectId],
    references: [projects.id],
  }),
  product: one(products, {
    fields: [projectProducts.productId],
    references: [products.id],
  }),
}));

export const inquiriesRelations = relations(inquiries, ({ one }) => ({
  product: one(products, {
    fields: [inquiries.productId],
    references: [products.id],
  }),
  solution: one(solutions, {
    fields: [inquiries.solutionId],
    references: [solutions.id],
  }),
}));

export const projectSolutionsRelations = relations(projectSolutions, ({ one }) => ({
  project: one(projects, {
    fields: [projectSolutions.projectId],
    references: [projects.id],
  }),
  solution: one(solutions, {
    fields: [projectSolutions.solutionId],
    references: [solutions.id],
  }),
}));
