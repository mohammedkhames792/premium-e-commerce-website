import { toast } from "sonner";
import { useCartStore } from "@/stores/cartStore";
import { useUIStore } from "@/stores/uiStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import type { ActionResult, Product } from "@/types";
import { requiresOptions } from "@/utils/catalog";

interface AddOptions {
  color: string;
  size: string | null;
  quantity: number;
}

/** Shared cart / wishlist interactions with consistent toast feedback. */
export function useShopActions() {
  const addItem = useCartStore((s) => s.addItem);
  const setCartOpen = useUIStore((s) => s.setCartOpen);
  const openQuickView = useUIStore((s) => s.openQuickView);
  const toggle = useWishlistStore((s) => s.toggle);

  const addToCart = (product: Product, options: AddOptions, openDrawer = true): ActionResult => {
    const result = addItem(product, options);
    if (result.ok) {
      toast.success(result.message);
      if (openDrawer) setCartOpen(true);
    } else {
      toast.error(result.message);
    }
    return result;
  };

  /** Adds directly when no options are needed, otherwise opens Quick View. */
  const quickAdd = (product: Product, fromWishlist = false): void => {
    if (requiresOptions(product)) {
      openQuickView(product.id, fromWishlist);
      return;
    }
    const result = addToCart(product, { color: product.colors[0]?.name ?? "Default", size: null, quantity: 1 }, false);
    if (result.ok && fromWishlist) useWishlistStore.getState().remove(product.id);
  };

  const toggleWishlist = (product: Product): void => {
    const added = toggle(product.id);
    toast(added ? "Saved to your wishlist" : "Removed from wishlist", { description: product.name });
  };

  return { addToCart, quickAdd, toggleWishlist };
}
