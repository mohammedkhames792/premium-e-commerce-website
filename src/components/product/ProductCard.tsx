import { Link } from "react-router-dom";
import { Eye, ShoppingBag } from "lucide-react";
import { useStock } from "@/hooks/useCart";
import { useShopActions } from "@/hooks/useShopActions";
import { useUIStore } from "@/stores/uiStore";
import type { Product, ViewMode } from "@/types";
import { requiresOptions } from "@/utils/catalog";
import { cn } from "@/utils/cn";
import { discountPercent } from "@/utils/format";
import { PriceTag } from "@/components/ui/PriceTag";
import { Rating } from "@/components/ui/Rating";
import { WishlistButton } from "./WishlistButton";

interface ProductCardProps {
  product: Product;
  view?: ViewMode;
  className?: string;
}

export function ProductCard({ product, view = "grid", className }: ProductCardProps) {
  const stock = useStock(product);
  const { quickAdd } = useShopActions();
  const openQuickView = useUIStore((s) => s.openQuickView);
  const pct = discountPercent(product.price, product.originalPrice);
  const soldOut = stock <= 0;
  const isList = view === "list";
  const needsOptions = requiresOptions(product);

  return (
    <article
      className={cn(
        "group relative flex h-full overflow-hidden rounded-2xl border border-transparent bg-card transition duration-300 hover:border-line hover:shadow-xl hover:shadow-black/5",
        isList ? "flex-row gap-4 sm:gap-6" : "flex-col",
        className,
      )}
    >
      <div className={cn("relative shrink-0", isList ? "w-36 sm:w-56" : "w-full")}>
        <Link
          to={`/product/${product.id}`}
          className={cn("block overflow-hidden rounded-2xl bg-surface", isList ? "h-full min-h-44" : "aspect-[4/5]")}
          aria-label={product.name}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className={cn(
              "h-full w-full object-cover transition duration-500",
              product.images[1] ? "group-hover:opacity-0" : "group-hover:scale-105",
              soldOut && "grayscale-[60%]",
            )}
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100"
            />
          )}
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 flex flex-col items-start gap-1.5">
          {pct > 0 && (
            <span className="rounded-full bg-rose-500 px-2.5 py-1 text-[11px] font-bold text-white shadow">-{pct}%</span>
          )}
          {product.bestSeller && !soldOut && (
            <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-bg">Best seller</span>
          )}
          {soldOut && (
            <span className="rounded-full bg-bg px-2.5 py-1 text-[11px] font-bold text-ink shadow">Sold out</span>
          )}
        </div>

        <WishlistButton product={product} className="absolute top-3 right-3" />

        {!soldOut && (
          <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-100 transition duration-300 md:translate-y-2 md:opacity-0 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 md:group-hover:translate-y-0 md:group-hover:opacity-100">
            <button
              type="button"
              onClick={() => quickAdd(product)}
              className="flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-bg shadow-lg transition hover:opacity-90 active:scale-[0.98]"
              aria-label={needsOptions ? `Select options for ${product.name}` : `Add ${product.name} to cart`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">{needsOptions ? "Select options" : "Add to cart"}</span>
              <span className="sm:hidden">{needsOptions ? "Options" : "Add"}</span>
            </button>
            <button
              type="button"
              onClick={() => openQuickView(product.id)}
              aria-label={`Quick view ${product.name}`}
              className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-bg text-ink shadow-lg transition hover:bg-surface sm:flex"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div className={cn("flex min-w-0 flex-1 flex-col", isList ? "justify-center py-3 pr-4" : "px-1 pt-3 pb-2")}>
        <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">{product.brand}</p>
        <h3 className={cn("mt-0.5 font-semibold text-ink", isList ? "text-lg" : "text-sm sm:text-[15px]")}>
          <Link to={`/product/${product.id}`} className="line-clamp-2 transition hover:text-brand">
            {product.name}
          </Link>
        </h3>
        <Rating value={product.rating} count={product.reviewCount} className="mt-1.5" />
        {isList && <p className="mt-3 line-clamp-2 hidden text-sm text-muted sm:block">{product.description}</p>}

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div>
            <PriceTag price={product.price} originalPrice={product.originalPrice} />
            {!soldOut && stock <= 5 && <p className="mt-1 text-xs font-medium text-amber-600">Only {stock} left</p>}
          </div>
          <div className="flex items-center gap-1">
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-3.5 w-3.5 rounded-full border border-black/10"
                style={{ backgroundColor: c.hex }}
              />
            ))}
            {product.colors.length > 4 && <span className="text-[11px] text-muted">+{product.colors.length - 4}</span>}
          </div>
        </div>

        {isList && !soldOut && (
          <div className="mt-4 hidden gap-2 sm:flex">
            <button
              type="button"
              onClick={() => quickAdd(product)}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition hover:brightness-110"
            >
              <ShoppingBag className="h-4 w-4" />
              {needsOptions ? "Select options" : "Add to cart"}
            </button>
            <button
              type="button"
              onClick={() => openQuickView(product.id)}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-ink transition hover:bg-surface"
            >
              <Eye className="h-4 w-4" /> Quick view
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
