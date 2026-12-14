import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ProductCard } from "@/components/product/ProductCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button, buttonStyles } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useStock } from "@/hooks/useCart";
import { useShopActions } from "@/hooks/useShopActions";
import { useProductsStore } from "@/stores/productsStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import type { Product } from "@/types";
import { requiresOptions } from "@/utils/catalog";

function WishlistItem({ product }: { product: Product }) {
  const stock = useStock(product);
  const remove = useWishlistStore((s) => s.remove);
  const { quickAdd } = useShopActions();

  return (
    <div className="flex flex-col gap-3">
      <ProductCard product={product} />
      <div className="grid grid-cols-[1fr_auto] gap-2 px-1">
        <Button size="sm" disabled={stock <= 0} onClick={() => quickAdd(product, true)}>
          <ShoppingBag className="h-4 w-4" />
          {stock <= 0 ? "Sold out" : requiresOptions(product) ? "Choose options & move" : "Move to cart"}
        </Button>
        <Button
          size="sm"
          variant="outline"
          aria-label={`Remove ${product.name} from wishlist`}
          onClick={() => {
            remove(product.id);
            toast("Removed from wishlist", { description: product.name });
          }}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export default function WishlistPage() {
  const ids = useWishlistStore((s) => s.ids);
  const clear = useWishlistStore((s) => s.clear);
  const products = useProductsStore((s) => s.products);
  const items = useMemo(
    () => ids.map((id) => products.find((p) => p.id === id)).filter((p): p is Product => Boolean(p)),
    [ids, products],
  );

  return (
    <div className="container-x py-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Wishlist" }]} />
      <div className="mt-4 mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Your wishlist</h1>
          <p className="mt-2 text-muted">{items.length} saved {items.length === 1 ? "item" : "items"} · stored in this browser</p>
        </div>
        {items.length > 0 && (
          <Button variant="outline" onClick={() => { clear(); toast("Wishlist cleared"); }}>
            <Trash2 className="h-4 w-4" /> Clear wishlist
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Tap the heart on any product to save it here for later."
          action={<Link to="/shop" className={buttonStyles({ size: "lg" })}>Discover products</Link>}
        />
      ) : (
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <WishlistItem key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
