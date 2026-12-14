import { useState } from "react";
import { AlertCircle, Check, ShoppingBag, Truck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { useStock } from "@/hooks/useCart";
import { useShopActions } from "@/hooks/useShopActions";
import { useCartStore } from "@/stores/cartStore";
import type { Product } from "@/types";
import { cn } from "@/utils/cn";
import { WishlistButton } from "./WishlistButton";

interface ProductPurchasePanelProps {
  product: Product;
  onAdded?: () => void;
  /** Hide the wishlist button (e.g. when it is rendered elsewhere). */
  hideWishlist?: boolean;
}

export function ProductPurchasePanel({ product, onAdded, hideWishlist }: ProductPurchasePanelProps) {
  const stock = useStock(product);
  const inCart = useCartStore((s) =>
    s.items.filter((i) => i.productId === product.id).reduce((n, i) => n + i.quantity, 0),
  );
  const { addToCart } = useShopActions();

  const [color, setColor] = useState<string | null>(product.colors.length === 1 ? product.colors[0].name : null);
  const [size, setSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [errors, setErrors] = useState<{ color?: string; size?: string }>({});

  const remaining = Math.max(0, stock - inCart);
  const qty = Math.min(quantity, Math.max(1, remaining));
  const needsSize = product.sizes.length > 0;
  const soldOut = stock <= 0;

  const submit = () => {
    const next: typeof errors = {};
    if (!color) next.color = "Please choose a color";
    if (needsSize && !size) next.size = "Please choose a size";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      toast.error("Select your options first", { description: Object.values(next).join(" · ") });
      return;
    }
    const result = addToCart(product, { color: color as string, size, quantity: qty });
    if (result.ok) {
      setQuantity(1);
      onAdded?.();
    }
  };

  return (
    <div className="space-y-6">
      {/* Color */}
      <div>
        <div className="mb-2.5 flex items-center justify-between text-sm">
          <span className="font-semibold text-ink">
            Color: <span className="font-normal text-muted">{color ?? "Select"}</span>
          </span>
          {errors.color && (
            <span className="flex items-center gap-1 text-xs font-medium text-rose-600">
              <AlertCircle className="h-3.5 w-3.5" /> {errors.color}
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label="Color">
          {product.colors.map((c) => {
            const active = color === c.name;
            return (
              <button
                key={c.name}
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={c.name}
                title={c.name}
                onClick={() => {
                  setColor(c.name);
                  setErrors((e) => ({ ...e, color: undefined }));
                }}
                className={cn(
                  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 p-1 transition",
                  active ? "border-brand" : "border-line hover:border-ink/40",
                )}
              >
                <span className="flex h-full w-full items-center justify-center rounded-full border border-black/10" style={{ backgroundColor: c.hex }}>
                  {active && <Check className="h-4 w-4" style={{ color: ["#111827", "#374151", "#1E3A8A", "#B91C1C", "#7C3AED", "#6B7B47"].includes(c.hex) ? "#fff" : "#111827" }} />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Size */}
      {needsSize && (
        <div>
          <div className="mb-2.5 flex items-center justify-between text-sm">
            <span className="font-semibold text-ink">
              Size: <span className="font-normal text-muted">{size ?? "Select"}</span>
            </span>
            {errors.size && (
              <span className="flex items-center gap-1 text-xs font-medium text-rose-600">
                <AlertCircle className="h-3.5 w-3.5" /> {errors.size}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={size === s}
                onClick={() => {
                  setSize(s);
                  setErrors((e) => ({ ...e, size: undefined }));
                }}
                className={cn(
                  "h-11 min-w-14 cursor-pointer rounded-xl border px-3 text-sm font-semibold transition",
                  size === s ? "border-ink bg-ink text-bg" : "border-line bg-card text-ink hover:border-ink/50",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Stock */}
      <div className="flex items-center gap-2 text-sm">
        <span
          className={cn(
            "h-2.5 w-2.5 rounded-full",
            soldOut ? "bg-rose-500" : stock <= 5 ? "bg-amber-500" : "bg-emerald-500",
          )}
        />
        <span className="font-medium text-ink">
          {soldOut ? "Out of stock" : stock <= 5 ? `Only ${stock} left — order soon` : "In stock — ready to ship"}
        </span>
        {inCart > 0 && !soldOut && <span className="text-muted">· {inCart} in your cart</span>}
      </div>

      {/* Quantity + CTA */}
      <div className="flex flex-wrap items-center gap-3">
        <QuantitySelector value={qty} max={Math.max(1, remaining)} onChange={setQuantity} />
        <Button
          size="lg"
          className="min-w-44 flex-1"
          onClick={submit}
          disabled={soldOut || remaining === 0}
        >
          <ShoppingBag className="h-5 w-5" />
          {soldOut ? "Out of stock" : remaining === 0 ? "Max quantity in cart" : "Add to cart"}
        </Button>
        {!hideWishlist && <WishlistButton product={product} variant="outline" />}
      </div>
      {!soldOut && remaining === 0 && (
        <p className="text-xs text-muted">You've added every available unit to your cart.</p>
      )}

      <p className="flex items-center gap-2 text-xs text-muted">
        <Truck className="h-4 w-4 text-brand" /> Free standard shipping on orders over $100.
      </p>
    </div>
  );
}
