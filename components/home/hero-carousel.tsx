"use client";

import { useCallback, useEffect, useState } from "react";
import { FrameImage } from "@/components/ui/media";
import { cn } from "@/lib/cn";
import { ar } from "@/lib/text";
import type { GalleryImage } from "@/lib/types";

const INTERVAL_MS = 5500;

export function HeroCarousel({
  images,
  label,
  className,
}: {
  images: GalleryImage[];
  label: string;
  className?: string;
}) {
  const total = images.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const advance = useCallback(() => {
    if (total < 2) return;
    setActive((index) => (index + 1) % total);
  }, [total]);

  useEffect(() => {
    if (total < 2 || paused) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(advance, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [advance, paused, total]);

  useEffect(() => {
    if (total < 2) return;
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [total]);

  if (!total) {
    return <div className={cn("material min-h-56 bg-charcoal", className)} />;
  }

  return (
    <div
      className={cn("material frame-zoom relative overflow-hidden", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      {images.map((image, index) => (
        <div
          key={`${image.src}-${index}`}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-out",
            index === active ? "opacity-100" : "opacity-0",
          )}
          aria-hidden={index !== active}
        >
          <FrameImage src={image.src} alt={ar(image.alt, label)} priority={index === 0} sizes="(min-width: 1024px) 55vw, 100vw" />
        </div>
      ))}
      <span className="absolute bottom-8 right-8 z-10 text-sm tracking-wide text-ivory">{label}</span>
      {total > 1 ? (
        <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center gap-2" role="tablist" aria-label="صور العرض">
          {images.map((image, index) => (
            <button
              key={`dot-${image.src}-${index}`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`صورة ${index + 1}`}
              onClick={() => setActive(index)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                index === active ? "w-8 bg-ivory" : "w-3 bg-ivory/45 hover:bg-ivory/70",
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
