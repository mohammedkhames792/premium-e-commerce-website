import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCartCount, useCartLines, useCartTotals } from "@/hooks/useCart";
import { useCartStore } from "@/stores/cartStore";
import { useUIStore } from "@/stores/uiStore";
import { CartItemRow } from "./CartItemRow";
import { FreeShippingProgress, PromoCodeInput, TotalsBreakdown } from "./CartSummary";

export function CartDrawer() {
  const navigate = useNavigate();
  const open = useUIStore((s) => s.cartOpen);
  const setOpen = useUIStore((s) => s.setCartOpen);
  const lines = useCartLines();
  const count = useCartCount();
  const totals = useCartTotals();
  const clear = useCartStore((s) => s.clear);
  const close = () => setOpen(false);

  const go = (to: string) => {
    close();
    navigate(to);
  };

  return (
    <Drawer
      open={open}
      onClose={close}
      title={`Your cart${count ? ` (${count})` : ""}`}
      headerExtra={
        lines.length > 0 && (
          <button
            onClick={() => {
              clear();
              toast("Cart cleared");
            }}
            className="mr-1 flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-muted transition hover:bg-rose-500/10 hover:text-rose-500"
          >
            <Trash2 className="h-4 w-4" /> Clear
          </button>
        )
      }
      footer={
        lines.length > 0 && (
          <div className="space-y-4">
            <PromoCodeInput />
            <TotalsBreakdown totals={totals} />
            <div className="grid gap-2">
              <Button size="lg" onClick={() => go("/checkout")}>Checkout</Button>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" onClick={() => go("/cart")}>View cart</Button>
                <Button variant="ghost" onClick={close}>Continue shopping</Button>
              </div>
            </div>
          </div>
        )
      }
    >
      {lines.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Discover something you'll love."
          action={
            <Link to="/shop" onClick={close} className={buttonStyles({ size: "lg" })}>
              Start shopping
            </Link>
          }
        />
      ) : (
        <div className="px-5 pt-4">
          <FreeShippingProgress totals={totals} />
          <ul className="divide-y divide-line">
            {lines.map((line) => (
              <CartItemRow key={line.key} line={line} compact />
            ))}
          </ul>
        </div>
      )}
    </Drawer>
  );
}
