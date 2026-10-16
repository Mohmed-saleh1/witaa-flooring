"use client";

import { useState } from "react";
import { FrameImage, MaterialFrame } from "@/components/ui/media";
import { ar } from "@/lib/text";
import type { GalleryImage } from "@/lib/types";

export function Gallery({ images, name, slug }: { images: GalleryImage[]; name: string; slug: string }) {
  const [active, setActive] = useState(0);
  const current = images[active];

  if (!current) {
    return <MaterialFrame slug={slug} label={name} className="min-h-[28rem] rounded-lg" />;
  }

  return (
    <div>
      <div className="relative min-h-[28rem] overflow-hidden rounded-lg bg-charcoal">
        <FrameImage src={current.src} alt={ar(current.alt, name)} priority />
      </div>
      {images.length > 1 ? (
        <div className="mt-3 flex gap-3 overflow-x-auto" role="list" aria-label="صور المادة">
          {images.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              role="listitem"
              aria-current={index === active}
              aria-label={`صورة ${index + 1}`}
              onClick={() => setActive(index)}
              className={`relative h-20 w-24 shrink-0 overflow-hidden rounded-md border ${index === active ? "border-accent" : "border-border"}`}
            >
              <FrameImage src={image.src} alt="" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
