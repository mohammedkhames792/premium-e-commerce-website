import { Check } from "lucide-react";
import { cn } from "@/utils/cn";
import { STEPS } from "./schema";

export function CheckoutStepper({ current, onSelect }: { current: number; onSelect: (step: number) => void }) {
  const all = [...STEPS.map((s) => s.label), "Confirmation"];
  return (
    <ol className="flex items-center" aria-label="Checkout progress">
      {all.map((label, i) => {
        const done = i < current;
        const active = i === current;
        const clickable = done;
        return (
          <li key={label} className={cn("flex items-center", i < all.length - 1 && "flex-1")}>
            <button
              type="button"
              disabled={!clickable}
              onClick={() => onSelect(i)}
              aria-current={active ? "step" : undefined}
              className={cn("flex items-center gap-2", clickable ? "cursor-pointer" : "cursor-default")}
            >
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition",
                  done && "bg-brand text-white",
                  active && "bg-brand text-white ring-4 ring-brand/20",
                  !done && !active && "border border-line bg-surface text-muted",
                )}
              >
                {done ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span className={cn("hidden text-sm font-semibold lg:block", active ? "text-ink" : "text-muted")}>{label}</span>
            </button>
            {i < all.length - 1 && <span className={cn("mx-2 h-0.5 flex-1 rounded sm:mx-3", done ? "bg-brand" : "bg-line")} aria-hidden />}
          </li>
        );
      })}
    </ol>
  );
}
