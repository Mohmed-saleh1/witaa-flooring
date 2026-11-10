"use client";

import { useCallback, useEffect, useState } from "react";
import { FrameImage, MaterialFrame } from "@/components/ui/media";
import { cn } from "@/lib/cn";
import { isVideoSrc } from "@/lib/media";
import { ar } from "@/lib/text";
import type { GalleryImage } from "@/lib/types";

const DEFAULT_AUTOPLAY_MS = 5000;

export function Gallery({
  images,
  name,
  slug,
  frameClassName,
  controls = false,
  autoPlay = true,
  autoPlayIntervalMs = DEFAULT_AUTOPLAY_MS,
}: {
  images: GalleryImage[];
  name: string;
  slug: string;
  frameClassName?: string;
  controls?: boolean;
  autoPlay?: boolean;
  autoPlayIntervalMs?: number;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = images[active];
  const total = images.length;
  const currentIsVideo = current ? isVideoSrc(current.src) : false;

  const show = useCallback(
    (index: number) => {
      setActive((index + total) % total);
    },
    [total],
  );

  useEffect(() => {
    // A video slide stays until the visitor moves on, so it is never swapped out mid-play.
    if (!autoPlay || total < 2 || paused || currentIsVideo) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => show(active + 1), autoPlayIntervalMs);
    return () => window.clearInterval(timer);
  }, [active, autoPlay, autoPlayIntervalMs, currentIsVideo, paused, show, total]);

  useEffect(() => {
    if (!autoPlay || total < 2) return;
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [autoPlay, total]);

  if (!current) {
    return <MaterialFrame slug={slug} label={name} className={cn("min-h-[28rem] rounded-lg", frameClassName)} />;
  }

  return (
    <div>
      <div
        className={cn("relative min-h-[28rem] overflow-hidden rounded-lg bg-charcoal", frameClassName)}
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
              "absolute inset-0 transition-opacity duration-700 ease-out",
              index === active ? "opacity-100" : "opacity-0",
            )}
            aria-hidden={index !== active}
          >
            {isVideoSrc(image.src) ? (
              // Only the visible slide mounts its video, so a hidden slide can never keep playing sound.
              index === active ? (
                <video
                  src={image.src}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={ar(image.alt, name)}
                  className="size-full bg-charcoal object-contain"
                />
              ) : null
            ) : (
              <FrameImage src={image.src} alt={ar(image.alt, name)} priority={index === 0} />
            )}
          </div>
        ))}
        {controls && total > 1 ? (
          <div
            className={cn(
              "pointer-events-none absolute inset-x-4 z-10 flex items-center justify-between gap-3",
              // Lift the buttons above the video player's own control bar.
              currentIsVideo ? "bottom-16" : "bottom-4",
            )}
          >
            <button
              type="button"
              onClick={() => show(active - 1)}
              className="pointer-events-auto inline-flex min-h-11 items-center rounded-md bg-charcoal/80 px-4 text-sm text-ivory"
            >
              السابق
            </button>
            <p className="font-latin pointer-events-auto rounded-md bg-charcoal/70 px-3 py-1 text-sm text-ivory" dir="ltr" aria-live="polite">
              {active + 1} / {total}
            </p>
            <button
              type="button"
              onClick={() => show(active + 1)}
              className="pointer-events-auto inline-flex min-h-11 items-center rounded-md bg-charcoal/80 px-4 text-sm text-ivory"
            >
              التالي
            </button>
          </div>
        ) : null}
      </div>
      {total > 1 ? (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1" role="list" aria-label="صور وفيديوهات المعرض">
          {images.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              role="listitem"
              aria-current={index === active}
              aria-label={`${isVideoSrc(image.src) ? "فيديو" : "صورة"} ${index + 1}`}
              onClick={() => show(index)}
              className={cn(
                "relative h-20 w-24 shrink-0 overflow-hidden rounded-md border-2 transition-all duration-200",
                index === active ? "border-accent scale-[1.02]" : "border-border opacity-80 hover:border-accent/60 hover:opacity-100",
              )}
            >
              {isVideoSrc(image.src) ? (
                <>
                  <video
                    src={`${image.src}#t=0.1`}
                    muted
                    playsInline
                    preload="metadata"
                    className="pointer-events-none size-full bg-charcoal object-cover"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 grid place-items-center bg-charcoal/30 text-ivory"
                  >
                    <svg viewBox="0 0 24 24" className="size-7" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </>
              ) : (
                <FrameImage src={image.src} alt="" />
              )}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
