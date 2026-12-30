import { cn } from "@/lib/utils";
import { BrandMark } from "./BrandMark";

export function BrandLogo({
  variant = "full",
  className,
  textClassName,
}: {
  variant?: "full" | "mark";
  className?: string;
  textClassName?: string;
}) {
  return (
    <span className={cn("site-brand", className)}>
      <BrandMark className="site-brand-mark" />
      {variant === "full" && (
        <span className={cn("site-brand-name", textClassName)}>
          <span className="site-brand-word">FLASH</span>
          <span className="site-brand-badge">4K</span>
          <span className="site-brand-iptv">IPTV</span>
        </span>
      )}
    </span>
  );
}
