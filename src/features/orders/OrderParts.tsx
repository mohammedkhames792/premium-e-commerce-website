import { Check, X } from "lucide-react";
import { ORDER_FLOW, ORDER_STATUS_META } from "@/constants";
import type { OrderStatus } from "@/types";
import { cn } from "@/utils/cn";

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const meta = ORDER_STATUS_META[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset", meta.className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {meta.label}
    </span>
  );
}

export function OrderTimeline({ status }: { status: OrderStatus }) {
  if (status === "cancelled") {
    return (
      <div className="flex items-center gap-3 rounded-2xl bg-rose-500/10 p-4 text-sm font-semibold text-rose-600">
        <X className="h-5 w-5" /> This order was cancelled.
      </div>
    );
  }
  const current = ORDER_FLOW.indexOf(status);
  return (
    <ol className="grid grid-cols-4 gap-2" aria-label="Order progress">
      {ORDER_FLOW.map((step, i) => {
        const done = i <= current;
        return (
          <li key={step} className="relative flex flex-col items-center text-center">
            {i > 0 && (
              <span className={cn("absolute top-4 right-1/2 h-0.5 w-full", i <= current ? "bg-brand" : "bg-line")} aria-hidden />
            )}
            <span
              className={cn(
                "relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-bold transition",
                done ? "border-brand bg-brand text-white" : "border-line bg-bg text-muted",
              )}
            >
              {done ? <Check className="h-4 w-4" /> : i + 1}
            </span>
            <span className={cn("mt-2 text-[11px] font-semibold sm:text-xs", done ? "text-ink" : "text-muted")}>
              {ORDER_STATUS_META[step].label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
