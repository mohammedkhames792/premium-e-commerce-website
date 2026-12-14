import { Link } from "react-router-dom";
import { PAYMENT_METHODS, SHIPPING_METHODS } from "@/constants";
import { TotalsBreakdown } from "@/features/cart/CartSummary";
import type { Order } from "@/types";
import { formatCurrency, round2 } from "@/utils/format";

export function OrderDetails({ order }: { order: Order }) {
  const { address, customer } = order;
  return (
    <div className="space-y-6">
      <ul className="divide-y divide-line rounded-2xl border border-line">
        {order.items.map((item) => (
          <li key={`${item.productId}-${item.color}-${item.size}`} className="flex items-center gap-4 p-4">
            <Link to={`/product/${item.productId}`} className="shrink-0">
              <img src={item.image} alt={item.name} className="h-20 w-16 rounded-xl object-cover" />
            </Link>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">{item.brand}</p>
              <Link to={`/product/${item.productId}`} className="block truncate text-sm font-semibold text-ink hover:text-brand">
                {item.name}
              </Link>
              <p className="text-xs text-muted">
                {[item.color, item.size].filter(Boolean).join(" · ")} · Qty {item.quantity}
              </p>
            </div>
            <p className="text-sm font-bold text-ink">{formatCurrency(round2(item.price * item.quantity))}</p>
          </li>
        ))}
      </ul>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4 text-sm">
          <div>
            <h4 className="mb-1 text-xs font-bold tracking-wider text-muted uppercase">Ship to</h4>
            <p className="font-semibold text-ink">{customer.fullName}</p>
            <p className="text-muted">{address.street}</p>
            <p className="text-muted">{address.city}, {address.postalCode}</p>
            <p className="text-muted">{address.country}</p>
            {address.instructions && <p className="mt-1 text-muted italic">“{address.instructions}”</p>}
          </div>
          <div>
            <h4 className="mb-1 text-xs font-bold tracking-wider text-muted uppercase">Contact</h4>
            <p className="text-muted">{customer.email}</p>
            <p className="text-muted">{customer.phone}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="mb-1 text-xs font-bold tracking-wider text-muted uppercase">Shipping</h4>
              <p className="text-ink">{SHIPPING_METHODS[order.shippingMethod].label}</p>
            </div>
            <div>
              <h4 className="mb-1 text-xs font-bold tracking-wider text-muted uppercase">Payment</h4>
              <p className="text-ink">{PAYMENT_METHODS[order.paymentMethod].label}</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl bg-surface p-5">
          <TotalsBreakdown totals={order.totals} promoCode={order.promoCode} />
        </div>
      </div>
    </div>
  );
}
