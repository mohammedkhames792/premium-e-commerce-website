import { create } from "zustand";
import { persist } from "zustand/middleware";
import { MAX_RECENTLY_VIEWED, STORAGE_KEYS } from "@/constants";
import { PRODUCTS } from "@/data/products";
import { persistStorage } from "@/lib/storage";
import type { Product, Review } from "@/types";
import { availableStock } from "@/utils/catalog";

interface ProductsState {
  products: Product[];
  /** Units purchased by this browser (reduces displayed stock). */
  sold: Record<string, number>;
  recentlyViewed: string[];
  userReviews: Review[];
  getProduct: (id: string) => Product | undefined;
  getStock: (id: string) => number;
  recordPurchase: (items: { productId: string; quantity: number }[]) => void;
  addRecentlyViewed: (id: string) => void;
  addReview: (review: Review) => void;
}

export const useProductsStore = create<ProductsState>()(
  persist(
    (set, get) => ({
      products: PRODUCTS,
      sold: {},
      recentlyViewed: [],
      userReviews: [],
      getProduct: (id) => get().products.find((p) => p.id === id),
      getStock: (id) => {
        const product = get().getProduct(id);
        return product ? availableStock(product, get().sold) : 0;
      },
      recordPurchase: (items) =>
        set((state) => {
          const sold = { ...state.sold };
          items.forEach(({ productId, quantity }) => {
            sold[productId] = (sold[productId] ?? 0) + quantity;
          });
          return { sold };
        }),
      addRecentlyViewed: (id) =>
        set((state) => {
          if (state.recentlyViewed[0] === id) return state;
          return {
            recentlyViewed: [id, ...state.recentlyViewed.filter((x) => x !== id)].slice(
              0,
              MAX_RECENTLY_VIEWED,
            ),
          };
        }),
      addReview: (review) => set((state) => ({ userReviews: [review, ...state.userReviews] })),
    }),
    {
      name: STORAGE_KEYS.products,
      version: 1,
      storage: persistStorage,
      partialize: (state) => ({
        sold: state.sold,
        recentlyViewed: state.recentlyViewed,
        userReviews: state.userReviews,
      }),
    },
  ),
);
