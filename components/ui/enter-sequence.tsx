import { cn } from "@/lib/cn";

/** Staggered fade-up on first paint (CSS only; respects reduced motion). */
export function EnterSequence({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("enter-seq", className)}>{children}</div>;
}
