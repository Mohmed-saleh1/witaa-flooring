import { brand } from "@/content/site";
import { cn } from "@/lib/cn";

const sizes = {
  sm: "h-14",
  md: "h-16",
  lg: "h-32",
} as const;

export function Logo({
  size = "md",
  className,
}: {
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <img
      src="/logo.png"
      alt={brand.name}
      width={512}
      height={512}
      className={cn("w-auto", sizes[size], className)}
    />
  );
}
