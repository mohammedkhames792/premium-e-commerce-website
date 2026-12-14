import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Info, Package, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button, buttonStyles } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ORDER_STATUS_META } from "@/constants";
import { OrderCard } from "@/features/orders/OrderCard";
import { useOrdersStore } from "@/stores/ordersStore";
import type { OrderStatus } from "@/types";
import { cn } from "@/utils/cn";

type Filter = "all" | OrderStatus;

export default function OrdersPage() {
  const orders = useOrdersStore((s) => s.orders);
  const clear = useOrdersStore((s) => s.clear);
  const [params] = useSearchParams();
  const highlight = params.get("order");
  const [filter, setFilter] = useState<Filter>("all");
  const [confirmClear, setConfirmClear] = useState(false);

  const counts = useMemo(
    () =>
      orders.reduce<Record<string, number>>((acc, o) => {
        acc[o.status] = (acc[o.status] ?? 0) + 1;
        return acc;
      }, {}),
    [orders],
  );
  const visible = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="container-x max-w-5xl py-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Orders" }]} />
      <div className="mt-4 mb-6 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Order history</h1>
        {orders.length > 0 &&
          (confirmClear ? (
            <span className="flex items-center gap-2 text-sm">
              <span className="font-semibold text-ink">Delete all local orders?</span>
              <Button size="sm" variant="dark" onClick={() => { clear(); setConfirmClear(false); toast("Order history cleared"); }}>Delete</Button>
              <Button size="sm" variant="ghost" onClick={() => setConfirmClear(false)}>Cancel</Button>
            </span>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setConfirmClear(true)}>
              <Trash2 className="h-4 w-4" /> Clear history
            </Button>
          ))}
      </div>

      <div className="mb-8 flex items-start gap-3 rounded-2xl border border-brand/20 bg-brand-soft/60 p-4 text-sm text-ink">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
        <p>
          <strong>Local demo session.</strong> These orders belong to this browser only — they're saved in localStorage,
          not tied to a customer account, and can't be seen from other devices. Statuses progress automatically to
          simulate fulfilment.
        </p>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No orders yet"
          description="When you place an order it will appear here with live-simulated tracking."
          action={<Link to="/shop" className={buttonStyles({ size: "lg" })}>Start shopping</Link>}
        />
      ) : (
        <>
          <div className="mb-6 flex flex-wrap gap-2">
            {([["all", "All"], ...Object.entries(ORDER_STATUS_META).map(([k, v]) => [k, v.label])] as [Filter, string][]).map(([key, label]) => {
              const count = key === "all" ? orders.length : (counts[key] ?? 0);
              return (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={cn(
                    "h-10 cursor-pointer rounded-full border px-4 text-sm font-semibold transition",
                    filter === key ? "border-ink bg-ink text-bg" : "border-line text-ink hover:border-ink/40",
                  )}
                >
                  {label} <span className="ml-1 opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
          {visible.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-line p-10 text-center text-sm text-muted">No orders with this status.</p>
          ) : (
            <div className="space-y-4">
              {visible.map((order) => (
                <OrderCard key={order.id} order={order} defaultOpen={order.id === highlight} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
