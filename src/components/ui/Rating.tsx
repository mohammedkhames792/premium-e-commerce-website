import { Star } from "lucide-react";
import { cn } from "@/utils/cn";
import { formatCompact } from "@/utils/format";

interface RatingProps {
  value: number;
  count?: number;
  size?: number;
  className?: string;
  showValue?: boolean;
}

export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  const row = (filled: boolean) => (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={filled ? "fill-amber-400 text-amber-400" : "text-line fill-line"}
          aria-hidden
        />
      ))}
    </div>
  );
  return (
    <span className="relative inline-flex" role="img" aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {row(false)}
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pct}%` }}>
        {row(true)}
      </span>
    </span>
  );
}

export function Rating({ value, count, size = 14, className, showValue = true }: RatingProps) {
  return (
    <div className={cn("flex items-center gap-1.5 text-xs text-muted", className)}>
      <Stars value={value} size={size} />
      {showValue && <span className="font-semibold text-ink">{value.toFixed(1)}</span>}
      {count !== undefined && <span>({formatCompact(count)})</span>}
    </div>
  );
}
