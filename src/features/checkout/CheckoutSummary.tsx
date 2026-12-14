import { Link } from "react-router-dom";
import { PromoCodeInput, TotalsBreakdown } from "@/features/cart/CartSummary";
import type { CartLine, OrderTotals } from "@/types";
import { formatCurrency, round2 } from "@/utils/format";

export function CheckoutSummary({ lines, totals }: { lines: CartLine[]; totals: OrderTotals }) {
  return (
    <aside className="h-fit space-y-5 rounded-3xl border border-line bg-surface p-6 lg:sticky lg:top-32">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-semibold text-ink">Order summary</h2>
        <Link to="/cart" className="text-xs font-semibold text-brand hover:underline">Edit cart</Link>
      </div>
      <ul className="max-h-72 space-y-4 overflow-y-auto pr-1">
        {lines.map((l) => (
          <li key={l.key} className="flex items-center gap-3">
            <span className="relative shrink-0">
              <img src={l.product.images[0]} alt="" className="h-16 w-14 rounded-lg object-cover" />
              <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[11px] font-bold text-bg">
                {l.quantity}
              </span>
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">{l.product.name}</p>
              <p className="text-xs text-muted">{[l.color, l.size].filter(Boolean).join(" · ")}</p>
            </div>
            <p className="text-sm font-bold text-ink">{formatCurrency(round2(l.product.price * l.quantity))}</p>
          </li>
        ))}
      </ul>
      <PromoCodeInput />
      <TotalsBreakdown totals={totals} />
    </aside>
  );
}
