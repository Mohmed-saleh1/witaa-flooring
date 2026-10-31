import Link from "next/link";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-charcoal text-ivory hover:bg-[#3a3835]",
  accent: "bg-accent text-ivory hover:bg-accent-strong",
  outline: "border border-charcoal/25 text-charcoal hover:border-charcoal bg-transparent",
  inverse: "bg-ivory text-charcoal hover:bg-surface",
  inverseOutline: "border border-ivory/30 bg-transparent text-ivory hover:border-ivory hover:bg-ivory/10",
  ghost: "text-charcoal hover:bg-charcoal/5",
} as const;

type Variant = keyof typeof variants;

const base =
  "inline-flex items-center justify-center gap-2 min-h-12 px-5 text-sm font-medium rounded-md transition-[color,transform,box-shadow] duration-200 hover:-translate-y-px active:translate-y-0 disabled:opacity-60 motion-reduce:transform-none";

export function Button({
  href,
  variant = "primary",
  className,
  children,
  target,
  rel,
  type = "button",
  disabled,
}: {
  href?: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const classes = cn(base, variants[variant], className);
  if (href) {
    const external = href.startsWith("http");
    if (external) {
      return (
        <a href={href} className={classes} target={target ?? "_blank"} rel={rel ?? "noopener noreferrer"}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={classes} disabled={disabled}>
      {children}
    </button>
  );
}
