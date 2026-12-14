import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Info, PackageSearch } from "lucide-react";
import { buttonStyles } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { OrderDetails } from "@/features/orders/OrderDetails";
import { OrderStatusBadge, OrderTimeline } from "@/features/orders/OrderParts";
import { useOrdersStore } from "@/stores/ordersStore";
import { formatDate } from "@/utils/format";

export default function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const order = useOrdersStore((s) => s.orders.find((o) => o.id === orderId));

  if (!order) {
    return (
      <div className="container-x py-16">
        <EmptyState
          icon={PackageSearch}
          title="Order not found"
          description="We couldn't find that order in this browser's local history."
          action={<Link to="/orders" className={buttonStyles({ size: "lg" })}>View order history</Link>}
        />
      </div>
    );
  }

  return (
    <div className="container-x max-w-4xl py-10 lg:py-16">
      <div className="text-center">
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-500/30"
        >
          <Check className="h-10 w-10" strokeWidth={3} />
        </motion.span>
        <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Thank you for your order!</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Your order has been placed successfully. A confirmation would be sent to <strong className="text-ink">{order.customer.email}</strong> in a real store.
        </p>
        <div className="mx-auto mt-6 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-line bg-surface px-6 py-4">
          <div className="text-left">
            <p className="text-xs font-semibold tracking-wider text-muted uppercase">Order ID</p>
            <p className="font-mono text-base font-bold text-ink">{order.id}</p>
          </div>
          <div className="text-left">
            <p className="text-xs font-semibold tracking-wider text-muted uppercase">Placed</p>
            <p className="text-sm font-semibold text-ink">{formatDate(order.createdAt, true)}</p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>
      </div>

      <div className="mt-10 space-y-8 rounded-3xl border border-line bg-card p-5 sm:p-8">
        <OrderTimeline status={order.status} />
        <OrderDetails order={order} />
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-2xl bg-brand-soft/60 p-4 text-sm text-ink">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
        <p>This was a simulated checkout. No payment was taken and nothing will ship. Your order is saved in this browser's local history.</p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to={`/orders?order=${order.id}`} className={buttonStyles({ size: "lg" })}>Track in order history</Link>
        <Link to="/shop" className={buttonStyles({ size: "lg", variant: "outline" })}>Continue shopping</Link>
      </div>
    </div>
  );
}
