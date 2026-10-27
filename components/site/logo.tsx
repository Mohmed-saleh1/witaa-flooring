import { brand } from "@/content/site";
import { cn } from "@/lib/cn";

const sizes = {
  sm: "h-20",
  md: "h-28",
  lg: "h-56",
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
      width={318}
      height={510}
      className={cn("w-auto", sizes[size], className)}
    />
  );
}
