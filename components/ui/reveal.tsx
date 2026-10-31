import { cn } from "@/lib/cn";

const variantClass = {
  up: "reveal-up",
  in: "reveal-in",
  scale: "reveal-scale",
  start: "reveal-start",
} as const;

/** Scroll-triggered block — paired with `ScrollRevealRoot` in the site layout. */
export function Reveal({
  children,
  className,
  delayMs = 0,
  variant = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: keyof typeof variantClass;
}) {
  return (
    <div
      data-reveal
      className={cn("reveal", variantClass[variant], className)}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
