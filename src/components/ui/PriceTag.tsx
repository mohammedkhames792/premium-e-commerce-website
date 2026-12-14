import { cn } from "@/utils/cn";
import { discountPercent, formatCurrency } from "@/utils/format";

interface PriceTagProps {
  price: number;
  originalPrice: number;
  size?: "sm" | "md" | "lg";
  showBadge?: boolean;
  className?: string;
}

const sizeClass = { sm: "text-sm", md: "text-base", lg: "text-3xl" };

export function PriceTag({ price, originalPrice, size = "md", showBadge = false, className }: PriceTagProps) {
  const pct = discountPercent(price, originalPrice);
  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-1", className)}>
      <span className={cn("font-bold text-ink", sizeClass[size])}>{formatCurrency(price)}</span>
      {pct > 0 && (
        <span className={cn("text-muted line-through", size === "lg" ? "text-lg" : "text-xs")}>
          {formatCurrency(originalPrice)}
        </span>
      )}
      {showBadge && pct > 0 && (
        <span className="rounded-full bg-rose-500/10 px-2 py-0.5 text-xs font-bold text-rose-600">
          Save {pct}%
        </span>
      )}
    </div>
  );
}
