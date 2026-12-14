import { Link } from "react-router-dom";
import { ArrowLeft, Lock, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonStyles } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { CartItemRow } from "@/features/cart/CartItemRow";
import { FreeShippingProgress, PromoCodeInput, TotalsBreakdown } from "@/features/cart/CartSummary";
import { useCartLines, useCartTotals } from "@/hooks/useCart";
import { useCartStore } from "@/stores/cartStore";

export default function CartPage() {
  const lines = useCartLines();
  const totals = useCartTotals();
  const clear = useCartStore((s) => s.clear);

  if (lines.length === 0) {
    return (
      <div className="container-x py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Add a few things you love and they'll show up here, saved in your browser."
          action={
            <>
              <Link to="/shop" className={buttonStyles({ size: "lg" })}>Continue shopping</Link>
              <Link to="/wishlist" className={buttonStyles({ size: "lg", variant: "outline" })}>View wishlist</Link>
            </>
          }
        />
      </div>
    );
  }

  return (
    <div className="container-x py-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Cart" }]} />
      <div className="mt-4 mb-8 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Shopping cart</h1>
        <button
          onClick={() => {
            clear();
            toast("Cart cleared");
          }}
          className="flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-muted transition hover:bg-rose-500/10 hover:text-rose-500"
        >
          <Trash2 className="h-4 w-4" /> Clear cart
        </button>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {lines.map((line) => (
              <CartItemRow key={line.key} line={line} />
            ))}
          </ul>
          <Link to="/shop" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-brand">
            <ArrowLeft className="h-4 w-4" /> Continue shopping
          </Link>
        </div>

        <aside className="h-fit space-y-5 rounded-3xl border border-line bg-surface p-6 lg:sticky lg:top-32">
          <h2 className="font-display text-2xl font-semibold text-ink">Order summary</h2>
          <FreeShippingProgress totals={totals} />
          <PromoCodeInput />
          <TotalsBreakdown totals={totals} shippingNote="standard" />
          <Link to="/checkout" className={buttonStyles({ size: "lg", className: "w-full" })}>
            <Lock className="h-4 w-4" /> Proceed to checkout
          </Link>
          <p className="text-center text-xs text-muted">Express shipping and payment options are available at checkout.</p>
        </aside>
      </div>
    </div>
  );
}
