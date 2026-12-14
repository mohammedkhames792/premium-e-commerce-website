import { useMemo } from "react";
import { useCartStore } from "@/stores/cartStore";
import { useProductsStore } from "@/stores/productsStore";
import type { CartLine, Product, ShippingMethodId } from "@/types";
import { calculateTotals } from "@/utils/pricing";

export function useCartLines(): CartLine[] {
  const items = useCartStore((s) => s.items);
  const products = useProductsStore((s) => s.products);
  return useMemo(
    () =>
      items.flatMap((item) => {
        const product = products.find((p) => p.id === item.productId);
        return product ? [{ ...item, product }] : [];
      }),
    [items, products],
  );
}

export function useCartCount(): number {
  return useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));
}

export function useCartTotals(method: ShippingMethodId = "standard") {
  const lines = useCartLines();
  const promoCode = useCartStore((s) => s.promoCode);
  return useMemo(() => calculateTotals(lines, method, promoCode), [lines, method, promoCode]);
}

/** Live stock for a product (static stock minus units purchased in this browser). */
export function useStock(product: Product): number {
  const sold = useProductsStore((s) => s.sold[product.id] ?? 0);
  return Math.max(0, product.stock - sold);
}
