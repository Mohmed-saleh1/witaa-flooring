export type Localized = {
  ar: string;
  en?: string;
};

export type Spec = {
  label: Localized;
  value: Localized;
};

export type ColorOption = {
  name: Localized;
  hex: string;
};

export type GalleryImage = {
  src: string;
  alt: Localized;
};

export type Requirement = {
  title: Localized;
  body: Localized;
};

export type Availability = "available" | "on_request" | "unavailable";

export type InquiryIntent = "buy" | "quote" | "sample" | "consult";

export type InquiryStatus = "new" | "contacted" | "closed";

export type PublicCategory = {
  id: string;
  slug: string;
  name: Localized;
  description: Localized;
  image: string | null;
  sortOrder: number;
};

export type PublicSolution = {
  id: string;
  slug: string;
  name: Localized;
  description: Localized;
  requirements: Requirement[];
  images: GalleryImage[];
  sortOrder: number;
};

export type PublicProduct = {
  id: string;
  slug: string;
  name: Localized;
  description: Localized;
  material: Localized;
  specifications: Spec[];
  sizes: Localized[];
  colors: ColorOption[];
  images: GalleryImage[];
  applications: Localized[];
  priceSar: string | null;
  availability: Availability;
  featured: boolean;
  category: PublicCategory;
  solutions: Array<Pick<PublicSolution, "id" | "slug" | "name" | "description"> & { image: string | null }>;
};

export type PublicProject = {
  id: string;
  slug: string;
  name: Localized;
  description: Localized;
  location: Localized;
  projectType: Localized;
  images: GalleryImage[];
  products: Array<Pick<PublicProduct, "id" | "slug" | "name"> & { image: string | null }>;
  solutions: Array<Pick<PublicSolution, "id" | "slug" | "name" | "description"> & { image: string | null }>;
};

export type PublicSettings = {
  whatsappNumber: string;
  contactEmail: string;
  contactPhone: string;
  deliveryNote: Localized;
  address: Localized;
};

export const tones = ["wood", "textile", "rubber", "stone", "grass"] as const;
export type MaterialTone = (typeof tones)[number];

export function toneForSlug(slug: string): MaterialTone {
  if (slug.includes("parquet") || slug.includes("wood")) return "wood";
  if (slug.includes("carpet") || slug.includes("mosque")) return "textile";
  if (slug.includes("rubber") || slug.includes("gym")) return "rubber";
  if (slug.includes("vinyl") || slug.includes("medical")) return "stone";
  if (slug.includes("grass") || slug.includes("outdoor")) return "grass";
  const index = Math.abs(hash(slug)) % tones.length;
  return tones[index] ?? "textile";
}

function hash(value: string) {
  return [...value].reduce((sum, char) => sum + char.charCodeAt(0), 0);
}
