"use client";

import { useState } from "react";
import { FrameImage, MaterialFrame } from "@/components/ui/media";
import { cn } from "@/lib/cn";
import { ar } from "@/lib/text";
import type { GalleryImage } from "@/lib/types";

export function Gallery({
  images,
  name,
  slug,
  frameClassName,
  controls = false,
}: {
  images: GalleryImage[];
  name: string;
  slug: string;
  frameClassName?: string;
  controls?: boolean;
}) {
  const [active, setActive] = useState(0);
  const current = images[active];
  const total = images.length;

  if (!current) {
    return <MaterialFrame slug={slug} label={name} className={cn("min-h-[28rem] rounded-lg", frameClassName)} />;
  }

  function show(index: number) {
    setActive((index + total) % total);
  }

  return (
    <div>
      <div className={cn("relative min-h-[28rem] overflow-hidden rounded-lg bg-charcoal", frameClassName)}>
        <FrameImage src={current.src} alt={ar(current.alt, name)} priority />
        {controls && total > 1 ? (
          <div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => show(active - 1)}
              className="inline-flex min-h-11 items-center rounded-md bg-charcoal/80 px-4 text-sm text-ivory"
            >
              السابق
            </button>
            <p className="font-latin rounded-md bg-charcoal/70 px-3 py-1 text-sm text-ivory" dir="ltr" aria-live="polite">
              {active + 1} / {total}
            </p>
            <button
              type="button"
              onClick={() => show(active + 1)}
              className="inline-flex min-h-11 items-center rounded-md bg-charcoal/80 px-4 text-sm text-ivory"
            >
              التالي
            </button>
          </div>
        ) : null}
      </div>
      {total > 1 ? (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1" role="list" aria-label="صور المادة">
          {images.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              role="listitem"
              aria-current={index === active}
              aria-label={`صورة ${index + 1}`}
              onClick={() => show(index)}
              className={`relative h-20 w-24 shrink-0 overflow-hidden rounded-md border-2 ${index === active ? "border-accent" : "border-border"}`}
            >
              <FrameImage src={image.src} alt="" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
