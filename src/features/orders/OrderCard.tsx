import { useState } from "react";
import { ChevronDown, FastForward, XCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { PAYMENT_METHODS } from "@/constants";
import { useOrdersStore } from "@/stores/ordersStore";
import type { Order } from "@/types";
import { cn } from "@/utils/cn";
import { formatCurrency, formatDate } from "@/utils/format";
import { OrderDetails } from "./OrderDetails";
import { OrderStatusBadge, OrderTimeline } from "./OrderParts";

export function OrderCard({ order, defaultOpen = false }: { order: Order; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const cancelOrder = useOrdersStore((s) => s.cancelOrder);
  const advanceOrder = useOrdersStore((s) => s.advanceOrder);

  const cancellable = order.status === "processing" || order.status === "confirmed";
  const advanceable = order.status !== "cancelled" && order.status !== "delivered";

  return (
    <article id={order.id} className="overflow-hidden rounded-3xl border border-line bg-card">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full cursor-pointer flex-wrap items-center gap-x-6 gap-y-3 p-5 text-left transition hover:bg-surface sm:p-6"
      >
        <div className="min-w-0 flex-1 basis-56">
          <p className="text-xs font-semibold tracking-wider text-muted uppercase">Order</p>
          <p className="truncate font-mono text-sm font-bold text-ink">{order.id}</p>
          <p className="mt-0.5 text-xs text-muted">{formatDate(order.createdAt, true)}</p>
        </div>
        <div className="flex -space-x-3">
          {order.items.slice(0, 4).map((item) => (
            <img key={`${item.productId}-${item.color}-${item.size}`} src={item.image} alt="" className="h-12 w-10 rounded-lg border-2 border-card object-cover" />
          ))}
          {order.items.length > 4 && (
            <span className="flex h-12 w-10 items-center justify-center rounded-lg border-2 border-card bg-surface text-xs font-bold text-ink">
              +{order.items.length - 4}
            </span>
          )}
        </div>
        <div className="text-right sm:text-left">
          <p className="text-xs text-muted">{order.totals.itemCount} items · {PAYMENT_METHODS[order.paymentMethod].label}</p>
          <p className="text-lg font-bold text-ink">{formatCurrency(order.totals.total)}</p>
        </div>
        <OrderStatusBadge status={order.status} />
        <ChevronDown className={cn("h-5 w-5 text-muted transition", open && "rotate-180")} />
      </button>

      {open && (
        <div className="space-y-6 border-t border-line p-5 sm:p-6">
          <OrderTimeline status={order.status} />
          <OrderDetails order={order} />

          {(cancellable || advanceable) && (
            <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
              {advanceable && (
                <Button
                  variant="soft"
                  size="sm"
                  onClick={() => {
                    advanceOrder(order.id);
                    toast.info("Demo: order status advanced");
                  }}
                >
                  <FastForward className="h-4 w-4" /> Simulate next status
                </Button>
              )}
              {cancellable &&
                (confirmCancel ? (
                  <span className="flex items-center gap-2 text-sm">
                    <span className="font-semibold text-ink">Cancel this order?</span>
                    <Button
                      size="sm"
                      variant="dark"
                      onClick={() => {
                        cancelOrder(order.id);
                        setConfirmCancel(false);
                        toast("Order cancelled", { description: order.id });
                      }}
                    >
                      Yes, cancel
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setConfirmCancel(false)}>Keep order</Button>
                  </span>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => setConfirmCancel(true)}>
                    <XCircle className="h-4 w-4" /> Cancel order
                  </Button>
                ))}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
