import { brand } from "@/content/site";
import { cn } from "@/lib/cn";

type Tone = "ink" | "ivory";

const tones = {
  ink: {
    plank: "#242321",
    accent: "#626653",
    lip: "#3A3E32",
    lipSide: "#2C2E26",
    seam: "#F5F1E8",
    word: "text-charcoal",
    sub: "text-muted",
  },
  ivory: {
    plank: "#F5F1E8",
    accent: "#8C7B62",
    lip: "#6E6558",
    lipSide: "#4A453E",
    seam: "#242321",
    word: "text-ivory",
    sub: "text-taupe",
  },
} as const;

export function LogoMark({ tone = "ink", className }: { tone?: Tone; className?: string }) {
  const color = tones[tone];

  return (
    <svg viewBox="0 0 48 48" className={cn("shrink-0", className)} aria-hidden>
      <path d="M6 20 L24 32 L24 37 L6 25 Z" fill={color.lip} />
      <path d="M24 32 L42 20 L42 25 L24 37 Z" fill={color.lipSide} />
      <path d="M24 8 L36 16 L12 16 Z" fill={color.plank} />
      <path d="M12 16 L36 16 L42 20 L36 24 L12 24 L6 20 Z" fill={color.accent} />
      <path d="M12 24 L36 24 L24 32 Z" fill={color.plank} />
      <path d="M12 16 H36 M12 24 H36" fill="none" stroke={color.seam} strokeWidth="1.15" />
    </svg>
  );
}

const sizes = {
  sm: { mark: "size-8", word: "text-lg", descriptor: false },
  md: { mark: "size-10", word: "text-xl", descriptor: true },
  lg: { mark: "size-14", word: "text-3xl", descriptor: true },
} as const;

export function Logo({
  tone = "ink",
  size = "md",
  className,
}: {
  tone?: Tone;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const scale = sizes[size];
  const color = tones[tone];

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark tone={tone} className={scale.mark} />
      <span className="flex min-w-0 flex-col">
        <span className={cn("font-semibold leading-[1.2]", scale.word, color.word)}>{brand.name}</span>
        {scale.descriptor ? (
          <span className={cn("mt-1 text-[0.68rem] leading-none", color.sub, size === "md" && "max-sm:sr-only")}>
            {brand.descriptor}
          </span>
        ) : null}
      </span>
    </span>
  );
}
