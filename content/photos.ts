import type { GalleryImage } from "@/lib/types";
import { localized } from "@/lib/text";

/** Product photography in `public/witaa`, served from the site. */
function shots(folder: string, files: string[], alt: string): GalleryImage[] {
  return files.map((file) => ({
    src: `/witaa/${folder}/${file}`,
    alt: localized(alt),
  }));
}

function coverFirst(images: GalleryImage[], index: number): GalleryImage[] {
  if (images.length < 2) return images;
  const start = index % images.length;
  return [...images.slice(start), ...images.slice(0, start)];
}

const parquet = shots(
  "باركيه",
  ["باركيه 1.png", "باركيه 2.png", "باركيه 3.jpeg", "باركيه 4.jpeg"],
  "أرضية باركيه خشبية",
);

const carpet = shots(
  "بلاطات موكيت",
  ["بلاط.jpeg", "بلاطك.jpeg", "بلاط22.jpeg", "بلاط 5.jpg", "بلاط 5.jpeg"],
  "بلاط موكيت",
);

const rubberGym = shots(
  "رابر",
  ["رابر - جيم.jpg", "رابر جيم 2.jpg", "رابر - جيم 3.jpg", "رابر - جيم 4.jpg", "0584947a99e8840fefef54165e6c378d.webp"],
  "أرضية مطاطية لصالة رياضية",
);

const rubberStable = shots(
  "رابر",
  [
    "horse-mat-unique-03_800x.webp",
    "horse-mat-unique-56_800x.webp",
    "equifloor-50cm-rubber-stable-mats-milndavie-farm-riding-centre-02.jpg",
  ],
  "أرضية مطاطية للاصطبل",
);

const vinyl = shots(
  "فينيل",
  ["فينيل.webp", "فينيلل.jpeg", "فينل.webp", "IMG_9724.webp", "IMG_9725.webp", "0840379a03.webp"],
  "أرضية فينيل",
);

const vinylCare = shots(
  "فينيل",
  ["hospital-vinyl-flooring-servic-20250709142103486.jpg", "فينيل.webp", "IMG_9724.webp", "IMG_9725.webp"],
  "أرضية فينيل لمنشأة صحية",
);

const grass = shots("عشب", ["عشب صناعي 1.jpeg", "عشب صناعي 2.jpeg", "عشب صناعي 3.jpeg"], "عشب صناعي");

const foam = shots("فوم", ["فوم.jpeg", "فوم 1.webp", "فوم2.jpeg"], "أرضية فوم");

export const sceneGalleries: Record<string, GalleryImage[]> = {
  hero: coverFirst(parquet, 1),
  parquet,
  carpet,
  "rubber-flooring": [...rubberGym, ...rubberStable],
  vinyl,
  "artificial-grass": grass,
  homes: [{ src: "/witaa/homes.webp", alt: localized("تشكيلة وِطاء لحلول الأرضيات") }],
  mosques: coverFirst(carpet, 1),
  offices: carpet,
  healthcare: vinylCare,
  gyms: rubberGym,
  stables: rubberStable,
  children: foam,
  outdoor: grass,
  hospitality: coverFirst(parquet, 3),
  commercial: vinyl,
};

export const scenePhotos: Record<string, string> = Object.fromEntries(
  Object.entries(sceneGalleries).flatMap(([slug, images]) => (images[0] ? [[slug, images[0].src]] : [])),
);

export const sceneAlt: Record<string, string> = {
  hero: "غرفة بإضاءة طبيعية وأرضية باركيه",
  parquet: "أرضية باركيه خشبية",
  carpet: "بلاط موكيت",
  "rubber-flooring": "أرضية مطاطية في صالة رياضية",
  vinyl: "أرضية فينيل",
  "artificial-grass": "عشب صناعي في مساحة خارجية",
  homes: "تشكيلة وِطاء لحلول الأرضيات",
  mosques: "بلاط موكيت للمساحات الواسعة",
  offices: "بلاط موكيت للمكاتب",
  healthcare: "أرضية فينيل في منشأة صحية",
  gyms: "أرضية مطاطية لصالة تدريب",
  stables: "أرضية مطاطية للاصطبل",
  children: "أرضية فوم لمساحات الأطفال",
  outdoor: "عشب صناعي للحدائق",
  hospitality: "أرضية باركيه للضيافة",
  commercial: "أرضية فينيل للمساحات التجارية",
};

function isPlaceholder(src?: string | null) {
  if (!src?.trim()) return true;
  return src.includes("images.unsplash.com");
}

/** Folder photography for a known material or space. Custom uploads stay in place. */
export function catalogGallery(slug: string, stored: GalleryImage[] = []): GalleryImage[] {
  const own = stored.filter((image) => !isPlaceholder(image.src));
  if (own.length) return own;
  return sceneGalleries[slug] ?? [];
}

export function catalogPhoto(slug: string, stored?: string | null): string | null {
  if (!isPlaceholder(stored)) return stored ?? null;
  return scenePhotos[slug] || stored || null;
}
