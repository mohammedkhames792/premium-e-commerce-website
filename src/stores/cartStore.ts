import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import { persistStorage } from "@/lib/storage";
import type { ActionResult, CartItem, Product } from "@/types";
import { makeCartKey } from "@/utils/catalog";
import { validatePromo } from "@/utils/pricing";
import { useProductsStore } from "./productsStore";

interface AddOptions {
  color: string;
  size: string | null;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  promoCode: string | null;
  addItem: (product: Product, options: AddOptions) => ActionResult;
  setQuantity: (key: string, quantity: number) => ActionResult;
  removeItem: (key: string) => void;
  clear: () => void;
  applyPromo: (code: string) => ActionResult;
  removePromo: () => void;
}

const quantityInCart = (items: CartItem[], productId: string, exceptKey?: string): number =>
  items
    .filter((i) => i.productId === productId && i.key !== exceptKey)
    .reduce((n, i) => n + i.quantity, 0);

const itemsTotal = (items: CartItem[]): number => {
  const { getProduct } = useProductsStore.getState();
  return items.reduce((sum, i) => sum + (getProduct(i.productId)?.price ?? 0) * i.quantity, 0);
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      promoCode: null,

      addItem: (product, { color, size, quantity }) => {
        const stock = useProductsStore.getState().getStock(product.id);
        if (stock <= 0) return { ok: false, message: `${product.name} is out of stock.` };

        const { items } = get();
        const room = stock - quantityInCart(items, product.id);
        if (room <= 0) {
          return {
            ok: false,
            message: `You already have all ${stock} available units in your cart.`,
          };
        }

        const qty = Math.max(1, Math.min(quantity, room));
        const key = makeCartKey(product.id, color, size);
        const existing = items.find((i) => i.key === key);

        set({
          items: existing
            ? items.map((i) => (i.key === key ? { ...i, quantity: i.quantity + qty } : i))
            : [...items, { key, productId: product.id, color, size, quantity: qty }],
        });

        return qty < quantity
          ? { ok: true, message: `Only ${qty} added — that's all the stock we have.` }
          : { ok: true, message: `${product.name} added to your cart.` };
      },

      setQuantity: (key, quantity) => {
        const { items } = get();
        const item = items.find((i) => i.key === key);
        if (!item) return { ok: false, message: "Item not found." };
        if (quantity <= 0) {
          set({ items: items.filter((i) => i.key !== key) });
          return { ok: true, message: "Item removed." };
        }
        const stock = useProductsStore.getState().getStock(item.productId);
        const max = Math.max(0, stock - quantityInCart(items, item.productId, key));
        const next = Math.min(quantity, max);
        if (next <= 0) {
          set({ items: items.filter((i) => i.key !== key) });
          return { ok: false, message: "That item is no longer in stock." };
        }
        set({ items: items.map((i) => (i.key === key ? { ...i, quantity: next } : i)) });
        return next < quantity
          ? { ok: false, message: `Only ${stock} in stock — quantity adjusted.` }
          : { ok: true, message: "Quantity updated." };
      },

      removeItem: (key) => set((s) => ({ items: s.items.filter((i) => i.key !== key) })),

      clear: () => set({ items: [], promoCode: null }),

      applyPromo: (code) => {
        const result = validatePromo(code, itemsTotal(get().items));
        if (result.ok && result.promo) set({ promoCode: result.promo.code });
        return { ok: result.ok, message: result.message };
      },

      removePromo: () => set({ promoCode: null }),
    }),
    {
      name: STORAGE_KEYS.cart,
      version: 1,
      storage: persistStorage,
    },
  ),
);
