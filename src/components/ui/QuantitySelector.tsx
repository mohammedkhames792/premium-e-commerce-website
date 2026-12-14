import { Minus, Plus } from "lucide-react";
import { cn } from "@/utils/cn";

interface QuantitySelectorProps {
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
  size?: "sm" | "md";
  className?: string;
}

export function QuantitySelector({ value, min = 1, max, onChange, size = "md", className }: QuantitySelectorProps) {
  const btn = cn(
    "flex cursor-pointer items-center justify-center rounded-full text-ink transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent",
    size === "md" ? "h-10 w-10" : "h-8 w-8",
  );
  return (
    <div
      className={cn("inline-flex items-center rounded-full border border-line bg-card p-0.5", className)}
      role="group"
      aria-label="Quantity"
    >
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
        <Minus className="h-4 w-4" />
      </button>
      <span className={cn("text-center font-semibold text-ink tabular-nums", size === "md" ? "w-10 text-base" : "w-7 text-sm")} aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
