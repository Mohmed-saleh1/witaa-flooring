"use client";

import { useState } from "react";
import { saveCategory, saveProduct, saveProject, saveSettings, saveSolution } from "@/lib/actions/catalog";
import { isVideoSrc } from "@/lib/media";
import { ar } from "@/lib/text";
import type { ColorOption, GalleryImage, Localized, Requirement, Spec } from "@/lib/types";

type Option = { id: string; label: string };

function joinText(items: Localized[]) {
  return items.map((item) => ar(item)).join("\n");
}

function joinPairs(items: Array<{ label?: Localized; title?: Localized; value?: Localized; body?: Localized; name?: Localized; hex?: string }>) {
  return items
    .map((item) => {
      const left = ar(item.label ?? item.title ?? item.name);
      const right = item.hex ?? ar(item.value ?? item.body);
      return right ? `${left} | ${right}` : left;
    })
    .join("\n");
}

async function uploadImage(file: File) {
  const body = new FormData();
  body.set("file", file);
  const response = await fetch("/api/admin/upload", { method: "POST", body });
  let data: { url?: string; error?: string } = {};
  try {
    data = (await response.json()) as { url?: string; error?: string };
  } catch {
    throw new Error("تعذر رفع الملف، قد يكون أكبر من الحد المسموح");
  }
  if (!response.ok || !data.url) throw new Error(data.error ?? "تعذر رفع الملف");
  return data.url;
}

function storedSources(value: string) {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith("/") && !line.startsWith("//") && !line.includes("://"));
}

function ImageField({
  value,
  onChange,
  multiple = true,
  allowVideo = false,
}: {
  value: string;
  onChange: (value: string) => void;
  multiple?: boolean;
  /** Lets the admin upload MP4 / WebM videos next to the photos. */
  allowVideo?: boolean;
}) {
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const sources = storedSources(value);

  async function addFiles(files: File[]) {
    if (!files.length) {
      setError(allowVideo ? "لم يتم اختيار ملف" : "لم يتم اختيار صورة");
      return;
    }
    setError("");
    setUploading(true);
    try {
      const chosen = multiple ? files : files.slice(0, 1);
      const uploaded: string[] = [];
      for (const file of chosen) uploaded.push(await uploadImage(file));
      const next = multiple ? [...sources, ...uploaded] : uploaded;
      onChange(next.join("\n"));
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "تعذر رفع الصورة");
    } finally {
      setUploading(false);
    }
  }

  return (
    <fieldset className="grid gap-3">
      <legend className="text-sm">{allowVideo ? "الصور والفيديوهات" : multiple ? "الصور" : "الصورة"}</legend>
      {sources.length ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {sources.map((src) => (
            <li key={src} className="relative overflow-hidden rounded-md border border-border bg-surface">
              {isVideoSrc(src) ? (
                <>
                  <video
                    src={`${src}#t=0.1`}
                    muted
                    playsInline
                    preload="metadata"
                    className="pointer-events-none aspect-[4/3] w-full bg-charcoal object-cover"
                  />
                  <span className="absolute right-2 top-2 rounded-md bg-charcoal/90 px-2 py-1 text-xs text-ivory">فيديو</span>
                </>
              ) : (
                <img src={src} alt="" className="aspect-[4/3] w-full object-cover" />
              )}
              <button
                type="button"
                onClick={() => onChange(sources.filter((item) => item !== src).join("\n"))}
                className="absolute bottom-2 left-2 min-h-8 rounded-md bg-charcoal/90 px-2 text-xs text-ivory"
              >
                حذف
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted">{allowVideo ? "لم تُرفع صور أو فيديوهات بعد." : "لم تُرفع صور بعد."}</p>
      )}
      <label
        className={`relative inline-flex min-h-12 w-fit items-center overflow-hidden rounded-md border border-border px-4 text-sm hover:border-accent ${uploading ? "cursor-wait opacity-70" : "cursor-pointer"}`}
      >
        <input
          type="file"
          accept={
            allowVideo
              ? "image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime,.jpg,.jpeg,.png,.webp,.mp4,.webm,.mov"
              : "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
          }
          multiple={multiple}
          disabled={uploading}
          aria-label={allowVideo ? "رفع صور أو فيديوهات" : multiple ? "رفع صور" : "رفع صورة"}
          className="absolute inset-0 z-10 cursor-pointer opacity-0 disabled:cursor-wait"
          onChange={(event) => {
            const input = event.currentTarget;
            const files = input.files ? Array.from(input.files) : [];
            input.value = "";
            void addFiles(files);
          }}
        />
        {uploading ? "جارٍ الرفع…" : allowVideo ? "رفع صور أو فيديو" : multiple ? "رفع صور" : sources.length ? "استبدال الصورة" : "رفع صورة"}
      </label>
      <p className="text-sm text-muted">
        {allowVideo
          ? "صور JPG أو PNG أو WebP بحد 5 ميغابايت للصورة، وفيديو MP4 أو WebM بحد 100 ميغابايت للفيديو."
          : "JPG أو PNG أو WebP، بحد 5 ميغابايت للصورة."}
      </p>
      {error ? <p className="text-sm text-error">{error}</p> : null}
    </fieldset>
  );
}

function Checks({ name, options, selected }: { name: string; options: Option[]; selected: string[] }) {
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-2 text-sm">{name}</legend>
      {options.map((option) => (
        <label key={option.id} className="flex min-h-11 items-center gap-3 text-sm">
          <input type="checkbox" value={option.id} defaultChecked={selected.includes(option.id)} name="linked" />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}

function useSave(action: (input: unknown) => Promise<{ ok: false; message: string } | void>) {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(input: unknown) {
    setPending(true);
    setMessage("");
    const result = await action(input);
    if (result && !result.ok) setMessage(result.message);
    setPending(false);
  }
  return { message, pending, submit };
}

export function ProductEditor({
  product,
  categories,
  solutions,
}: {
  product?: {
    id: string;
    slug: string;
    categoryId: string;
    name: Localized;
    description: Localized;
    material: Localized;
    applications: Localized[];
    specifications: Spec[];
    sizes: Localized[];
    colors: ColorOption[];
    images: GalleryImage[];
    priceSar: string | null;
    availability: "available" | "on_request" | "unavailable";
    featured: boolean;
    published: boolean;
    solutionIds: string[];
  };
  categories: Option[];
  solutions: Option[];
}) {
  const { message, pending, submit } = useSave(saveProduct);
  const [images, setImages] = useState(storedSources(product?.images.map((image) => image.src).join("\n") ?? "").join("\n"));

  return (
    <form
      className="grid max-w-3xl gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        void submit({
          id: product?.id,
          name: form.get("name"),
          slug: form.get("slug"),
          categoryId: form.get("categoryId"),
          description: form.get("description"),
          material: form.get("material"),
          applications: form.get("applications"),
          specifications: form.get("specifications"),
          sizes: form.get("sizes"),
          colors: form.get("colors"),
          images,
          priceSar: form.get("priceSar"),
          availability: form.get("availability"),
          featured: form.get("featured") === "on",
          published: form.get("published") === "on",
          solutionIds: form.getAll("linked").map(String),
        });
      }}
    >
      <label className="field">
        <span>الاسم</span>
        <input name="name" required defaultValue={product ? ar(product.name) : ""} />
      </label>
      <label className="field">
        <span>المسار اللاتيني</span>
        <input name="slug" required dir="ltr" className="font-latin text-right" defaultValue={product?.slug ?? ""} />
      </label>
      <label className="field">
        <span>التصنيف</span>
        <select name="categoryId" required defaultValue={product?.categoryId ?? categories[0]?.id}>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.label}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>الوصف</span>
        <textarea name="description" required defaultValue={product ? ar(product.description) : ""} />
      </label>
      <label className="field">
        <span>المادة</span>
        <input name="material" required defaultValue={product ? ar(product.material) : ""} />
      </label>
      <label className="field">
        <span>الاستخدامات، سطر لكل استخدام</span>
        <textarea name="applications" defaultValue={product ? joinText(product.applications) : ""} />
      </label>
      <label className="field">
        <span>المواصفات: الاسم | القيمة</span>
        <textarea name="specifications" defaultValue={product ? joinPairs(product.specifications) : ""} />
      </label>
      <label className="field">
        <span>المقاسات، سطر لكل مقاس</span>
        <textarea name="sizes" defaultValue={product ? joinText(product.sizes) : ""} />
      </label>
      <label className="field">
        <span>الألوان: الاسم | #HEX</span>
        <textarea name="colors" defaultValue={product ? joinPairs(product.colors) : ""} />
      </label>
      <ImageField value={images} onChange={setImages} />
      <label className="field">
        <span>السعر بالريال، اختياري</span>
        <input name="priceSar" inputMode="decimal" dir="ltr" className="font-latin text-right" defaultValue={product?.priceSar ?? ""} />
      </label>
      <label className="field">
        <span>التوفر</span>
        <select name="availability" defaultValue={product?.availability ?? "on_request"}>
          <option value="available">متوفر</option>
          <option value="on_request">حسب الطلب</option>
          <option value="unavailable">غير متوفر</option>
        </select>
      </label>
      <Checks name="الحلول المرتبطة" options={solutions} selected={product?.solutionIds ?? []} />
      <label className="flex min-h-11 items-center gap-3">
        <input type="checkbox" name="featured" defaultChecked={product?.featured} />
        إبراز في الرئيسية
      </label>
      <label className="flex min-h-11 items-center gap-3">
        <input type="checkbox" name="published" defaultChecked={product?.published} />
        نشر
      </label>
      {message ? <p className="text-sm text-error">{message}</p> : null}
      <button type="submit" disabled={pending} className="min-h-12 rounded-md bg-charcoal px-5 text-ivory">
        {pending ? "جارٍ الحفظ…" : "حفظ"}
      </button>
    </form>
  );
}

export function CategoryEditor({
  category,
}: {
  category?: { id: string; slug: string; name: Localized; description: Localized; image: string | null; sortOrder: number };
}) {
  const { message, pending, submit } = useSave(saveCategory);
  const [image, setImage] = useState(storedSources(category?.image ?? "").join("\n"));
  return (
    <form
      className="grid max-w-3xl gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        void submit({
          id: category?.id,
          name: form.get("name"),
          slug: form.get("slug"),
          description: form.get("description"),
          image,
          sortOrder: form.get("sortOrder"),
        });
      }}
    >
      <label className="field">
        <span>الاسم</span>
        <input name="name" required defaultValue={category ? ar(category.name) : ""} />
      </label>
      <label className="field">
        <span>المسار</span>
        <input name="slug" required dir="ltr" className="font-latin text-right" defaultValue={category?.slug ?? ""} />
      </label>
      <label className="field">
        <span>الوصف</span>
        <textarea name="description" required defaultValue={category ? ar(category.description) : ""} />
      </label>
      <ImageField value={image} onChange={setImage} multiple={false} />
      <label className="field">
        <span>الترتيب</span>
        <input name="sortOrder" type="number" min={0} defaultValue={category?.sortOrder ?? 0} />
      </label>
      {message ? <p className="text-sm text-error">{message}</p> : null}
      <button disabled={pending} className="min-h-12 rounded-md bg-charcoal text-ivory" type="submit">
        {pending ? "جارٍ الحفظ…" : "حفظ"}
      </button>
    </form>
  );
}

export function SolutionEditor({
  solution,
  products,
}: {
  solution?: {
    id: string;
    slug: string;
    name: Localized;
    description: Localized;
    requirements: Requirement[];
    images: GalleryImage[];
    sortOrder: number;
    productIds: string[];
  };
  products: Option[];
}) {
  const { message, pending, submit } = useSave(saveSolution);
  const [images, setImages] = useState(storedSources(solution?.images.map((image) => image.src).join("\n") ?? "").join("\n"));
  return (
    <form
      className="grid max-w-3xl gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        void submit({
          id: solution?.id,
          name: form.get("name"),
          slug: form.get("slug"),
          description: form.get("description"),
          requirements: form.get("requirements"),
          images,
          sortOrder: form.get("sortOrder"),
          productIds: form.getAll("linked").map(String),
        });
      }}
    >
      <label className="field">
        <span>الاسم</span>
        <input name="name" required defaultValue={solution ? ar(solution.name) : ""} />
      </label>
      <label className="field">
        <span>المسار</span>
        <input name="slug" required dir="ltr" className="font-latin text-right" defaultValue={solution?.slug ?? ""} />
      </label>
      <label className="field">
        <span>الوصف</span>
        <textarea name="description" required defaultValue={solution ? ar(solution.description) : ""} />
      </label>
      <label className="field">
        <span>المتطلبات: العنوان | الشرح</span>
        <textarea name="requirements" defaultValue={solution ? joinPairs(solution.requirements) : ""} />
      </label>
      <ImageField value={images} onChange={setImages} />
      <label className="field">
        <span>الترتيب</span>
        <input name="sortOrder" type="number" min={0} defaultValue={solution?.sortOrder ?? 0} />
      </label>
      <Checks name="المنتجات المرتبطة" options={products} selected={solution?.productIds ?? []} />
      {message ? <p className="text-sm text-error">{message}</p> : null}
      <button disabled={pending} className="min-h-12 rounded-md bg-charcoal text-ivory" type="submit">
        {pending ? "جارٍ الحفظ…" : "حفظ"}
      </button>
    </form>
  );
}

export function ProjectEditor({
  project,
  products,
  solutions,
}: {
  project?: {
    id: string;
    slug: string;
    name: Localized;
    description: Localized;
    location: Localized;
    projectType: Localized;
    images: GalleryImage[];
    published: boolean;
    productIds: string[];
    solutionIds: string[];
  };
  products: Option[];
  solutions: Option[];
}) {
  const { message, pending, submit } = useSave(saveProject);
  const [images, setImages] = useState(storedSources(project?.images.map((image) => image.src).join("\n") ?? "").join("\n"));
  return (
    <form
      className="grid max-w-3xl gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        void submit({
          id: project?.id,
          name: form.get("name"),
          slug: form.get("slug"),
          description: form.get("description"),
          location: form.get("location"),
          projectType: form.get("projectType"),
          images,
          published: form.get("published") === "on",
          productIds: form.getAll("products").map(String),
          solutionIds: form.getAll("solutions").map(String),
        });
      }}
    >
      <label className="field">
        <span>اسم المشروع</span>
        <input name="name" required defaultValue={project ? ar(project.name) : ""} />
      </label>
      <label className="field">
        <span>المسار</span>
        <input name="slug" required dir="ltr" className="font-latin text-right" defaultValue={project?.slug ?? ""} />
      </label>
      <label className="field">
        <span>الوصف</span>
        <textarea name="description" required defaultValue={project ? ar(project.description) : ""} />
      </label>
      <label className="field">
        <span>الموقع</span>
        <input name="location" required defaultValue={project ? ar(project.location) : ""} />
      </label>
      <label className="field">
        <span>النوع</span>
        <input name="projectType" required defaultValue={project ? ar(project.projectType) : ""} />
      </label>
      <ImageField value={images} onChange={setImages} allowVideo />
      <ChecksField name="المنتجات" field="products" options={products} selected={project?.productIds ?? []} />
      <ChecksField name="الحلول" field="solutions" options={solutions} selected={project?.solutionIds ?? []} />
      <label className="flex min-h-11 items-center gap-3">
        <input type="checkbox" name="published" defaultChecked={project?.published} />
        نشر المشروع
      </label>
      {message ? <p className="text-sm text-error">{message}</p> : null}
      <button disabled={pending} className="min-h-12 rounded-md bg-charcoal text-ivory" type="submit">
        {pending ? "جارٍ الحفظ…" : "حفظ"}
      </button>
    </form>
  );
}

function ChecksField({
  name,
  field,
  options,
  selected,
}: {
  name: string;
  field: string;
  options: Option[];
  selected: string[];
}) {
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-2 text-sm">{name}</legend>
      {options.map((option) => (
        <label key={option.id} className="flex min-h-11 items-center gap-3 text-sm">
          <input type="checkbox" name={field} value={option.id} defaultChecked={selected.includes(option.id)} />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}

export function SettingsEditor({
  values,
}: {
  values: { whatsappNumber: string; contactEmail: string; contactPhone: string; deliveryNote: string; address: string };
}) {
  const { message, pending, submit } = useSave(saveSettings);
  return (
    <form
      className="grid max-w-3xl gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        void submit({
          whatsappNumber: form.get("whatsappNumber"),
          contactEmail: form.get("contactEmail"),
          contactPhone: form.get("contactPhone"),
          deliveryNote: form.get("deliveryNote"),
          address: form.get("address"),
        });
      }}
    >
      <label className="field">
        <span>رقم واتساب الدولي من غير +</span>
        <input name="whatsappNumber" dir="ltr" className="font-latin text-right" defaultValue={values.whatsappNumber} />
      </label>
      <label className="field">
        <span>البريد</span>
        <input name="contactEmail" type="email" dir="ltr" className="font-latin text-right" defaultValue={values.contactEmail} />
      </label>
      <label className="field">
        <span>هاتف ظاهر</span>
        <input name="contactPhone" dir="ltr" className="font-latin text-right" defaultValue={values.contactPhone} />
      </label>
      <label className="field">
        <span>ملاحظة التوصيل</span>
        <textarea name="deliveryNote" required defaultValue={values.deliveryNote} />
      </label>
      <label className="field">
        <span>العنوان</span>
        <input name="address" required defaultValue={values.address} />
      </label>
      {message ? <p className="text-sm text-error">{message}</p> : null}
      <button disabled={pending} className="min-h-12 rounded-md bg-charcoal text-ivory" type="submit">
        {pending ? "جارٍ الحفظ…" : "حفظ الإعدادات"}
      </button>
    </form>
  );
}
