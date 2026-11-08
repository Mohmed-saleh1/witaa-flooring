import Image from "next/image";
import { sceneAlt, scenePhotos } from "@/content/photos";
import { toneForSlug, type MaterialTone } from "@/lib/types";
import { cn } from "@/lib/cn";

export function MaterialFrame({
  slug,
  label,
  image,
  alt,
  className,
  priority = false,
}: {
  slug: string;
  label: string;
  image?: string | null;
  alt?: string;
  className?: string;
  priority?: boolean;
}) {
  const tone: MaterialTone = toneForSlug(slug);
  const src = image || scenePhotos[slug];
  const hasMinHeight = className?.includes("min-h-");
  return (
    <div className={cn("material relative", !hasMinHeight && "min-h-56", !src && `tone-${tone}`, className)}>
      {src ? <FrameImage src={src} alt={alt || sceneAlt[slug] || label} priority={priority} /> : null}
      <span className={cn("absolute bottom-8 right-8 z-10 text-sm tracking-wide", src && "text-ivory")}>{label}</span>
    </div>
  );
}

export function FrameImage({
  src,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  fit = "cover",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  /** "cover" fills the frame and may crop; "contain" shows the whole image. */
  fit?: "cover" | "contain";
}) {
  const fitClass = fit === "contain" ? "object-contain" : "object-cover";

  if (src.startsWith("/") || src.startsWith("https://images.unsplash.com/")) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={fitClass}
      />
    );
  }

  return (
    // Remote catalog URLs are entered by the admin and are not limited to one host.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={`absolute inset-0 h-full w-full ${fitClass}`} loading={priority ? "eager" : "lazy"} />
  );
}
