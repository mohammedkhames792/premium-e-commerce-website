import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PriceTag } from "@/components/ui/PriceTag";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { useStock } from "@/hooks/useCart";
import { useCartStore } from "@/stores/cartStore";
import { useUIStore } from "@/stores/uiStore";
import type { CartLine } from "@/types";
import { formatCurrency, round2 } from "@/utils/format";

export function CartItemRow({ line, compact = false }: { line: CartLine; compact?: boolean }) {
  const { product } = line;
  const stock = useStock(product);
  const othersInCart = useCartStore((s) =>
    s.items.filter((i) => i.productId === product.id && i.key !== line.key).reduce((n, i) => n + i.quantity, 0),
  );
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const setCartOpen = useUIStore((s) => s.setCartOpen);

  const max = Math.max(line.quantity, stock - othersInCart);
  const image = product.images[0];
  const variant = [line.color, line.size].filter(Boolean).join(" · ");

  const change = (qty: number) => {
    const result = setQuantity(line.key, qty);
    if (!result.ok) toast.warning(result.message);
  };

  const remove = () => {
    removeItem(line.key);
    toast("Removed from cart", { description: product.name });
  };

  return (
    <li className="flex gap-4 py-5">
      <Link
        to={`/product/${product.id}`}
        onClick={() => setCartOpen(false)}
        className={`shrink-0 overflow-hidden rounded-xl bg-surface ${compact ? "h-24 w-20" : "h-32 w-28 sm:h-36 sm:w-32"}`}
      >
        <img src={image} alt={product.name} className="h-full w-full object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">{product.brand}</p>
            <Link
              to={`/product/${product.id}`}
              onClick={() => setCartOpen(false)}
              className="line-clamp-2 text-sm font-semibold text-ink transition hover:text-brand"
            >
              {product.name}
            </Link>
            <p className="mt-0.5 text-xs text-muted">{variant}</p>
          </div>
          <button
            onClick={remove}
            aria-label={`Remove ${product.name} from cart`}
            className="-mr-2 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-rose-500/10 hover:text-rose-500"
          >
            <Trash2 className="h-[18px] w-[18px]" />
          </button>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-3">
          <div>
            <QuantitySelector size="sm" value={line.quantity} max={max} onChange={change} min={0} />
            {line.quantity >= max && <p className="mt-1 text-[11px] font-medium text-amber-600">Max available</p>}
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-ink">{formatCurrency(round2(product.price * line.quantity))}</p>
            {line.quantity > 1 && (
              <PriceTag price={product.price} originalPrice={product.originalPrice} size="sm" className="justify-end text-xs text-muted" />
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
