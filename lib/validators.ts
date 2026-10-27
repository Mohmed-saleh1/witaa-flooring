import { z } from "zod";
import { lines, localized, pairLines } from "@/lib/text";
import type { Availability, ColorOption, GalleryImage, InquiryIntent, Localized, Requirement, Spec } from "@/lib/types";

function isStoredImage(src: string) {
  return src.startsWith("/") && !src.startsWith("//") && !src.includes("://") && !src.includes("..");
}

function storedImages(value: string) {
  return lines(value).every(isStoredImage);
}

const uploadedImages = z.string().max(8000).refine(storedImages, "ارفع الصور من جهازك");

export const slugSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "استخدم حروفًا إنجليزية صغيرة وشرطات فقط");

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "اكتب الاسم").max(80),
  phone: z
    .string()
    .trim()
    .min(8, "اكتب رقم جوال صحيح")
    .max(20)
    .regex(/^[0-9+\s()-]+$/, "اكتب رقم جوال صحيح"),
  email: z.string().trim().email("البريد غير واضح").or(z.literal("")).optional(),
  city: z.string().trim().max(80).optional(),
  message: z.string().trim().max(2000).optional(),
  intent: z.enum(["buy", "quote", "sample", "consult"]),
  productId: z.string().uuid().or(z.literal("")).optional(),
  solutionId: z.string().uuid().or(z.literal("")).optional(),
  website: z.string().optional(),
});

export const productInputSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(2).max(160),
  slug: slugSchema,
  categoryId: z.string().uuid(),
  description: z.string().trim().min(10).max(4000),
  material: z.string().trim().min(2).max(200),
  applications: z.string().max(2000),
  specifications: z.string().max(4000),
  sizes: z.string().max(2000),
  colors: z.string().max(2000),
  images: uploadedImages,
  priceSar: z.string().trim().max(20),
  availability: z.enum(["available", "on_request", "unavailable"]),
  featured: z.boolean(),
  published: z.boolean(),
  solutionIds: z.array(z.string().uuid()),
});

export const categoryInputSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(2).max(120),
  slug: slugSchema,
  description: z.string().trim().min(10).max(2000),
  image: z
    .string()
    .trim()
    .max(500)
    .refine((value) => value === "" || isStoredImage(value), "ارفع الصورة من جهازك")
    .optional(),
  sortOrder: z.coerce.number().int().min(0).max(999),
});

export const solutionInputSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(2).max(120),
  slug: slugSchema,
  description: z.string().trim().min(10).max(4000),
  requirements: z.string().max(4000),
  images: uploadedImages,
  sortOrder: z.coerce.number().int().min(0).max(999),
  productIds: z.array(z.string().uuid()),
});

export const projectInputSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(2).max(160),
  slug: slugSchema,
  description: z.string().trim().min(10).max(4000),
  location: z.string().trim().min(2).max(160),
  projectType: z.string().trim().min(2).max(120),
  images: uploadedImages,
  published: z.boolean(),
  productIds: z.array(z.string().uuid()),
  solutionIds: z.array(z.string().uuid()),
});

export const settingsInputSchema = z.object({
  whatsappNumber: z.string().trim().max(20),
  contactEmail: z.string().trim().email().or(z.literal("")),
  contactPhone: z.string().trim().max(20),
  deliveryNote: z.string().trim().min(4).max(500),
  address: z.string().trim().min(2).max(200),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8).max(200),
});

export function textList(value: string): Localized[] {
  return lines(value).map((line) => localized(line));
}

export function specList(value: string): Spec[] {
  return pairLines(value)
    .filter((pair) => pair.left && pair.right)
    .map((pair) => ({ label: localized(pair.left), value: localized(pair.right) }));
}

export function colorList(value: string): ColorOption[] {
  return pairLines(value)
    .filter((pair) => pair.left)
    .map((pair) => ({
      name: localized(pair.left),
      hex: /^#[0-9a-fA-F]{6}$/.test(pair.right) ? pair.right : "#A69A89",
    }));
}

export function imageList(value: string, alt: string): GalleryImage[] {
  return lines(value)
    .filter(isStoredImage)
    .map((src) => ({ src, alt: localized(alt) }));
}

export function requirementList(value: string): Requirement[] {
  return pairLines(value)
    .filter((pair) => pair.left && pair.right)
    .map((pair) => ({ title: localized(pair.left), body: localized(pair.right) }));
}

export function parsePrice(value: string) {
  if (!value.trim()) return null;
  const amount = Number(value.replace(/,/g, ""));
  if (!Number.isFinite(amount) || amount < 0) return null;
  return amount.toFixed(2);
}

export type ProductInput = z.infer<typeof productInputSchema>;
export type InquiryInput = z.infer<typeof inquirySchema> & { intent: InquiryIntent };
export type AvailabilityInput = Availability;
