import { useMemo } from "react";
import { useFiltersStore } from "@/stores/filtersStore";
import { useProductsStore } from "@/stores/productsStore";
import type { Product } from "@/types";
import { filterProducts, matchesQuery, sortProducts } from "@/utils/catalog";

export function useCatalog() {
  const products = useProductsStore((s) => s.products);
  const sold = useProductsStore((s) => s.sold);
  const state = useFiltersStore();
  const {
    query, categories, brands, priceRange, minRating, inStockOnly, minDiscount, colors, sizes, sort, visibleCount,
  } = state;

  const results = useMemo(
    () =>
      sortProducts(
        filterProducts(
          products,
          { query, categories, brands, priceRange, minRating, inStockOnly, minDiscount, colors, sizes },
          sold,
        ),
        sort,
      ),
    [products, sold, query, categories, brands, priceRange, minRating, inStockOnly, minDiscount, colors, sizes, sort],
  );

  const facets = useMemo(() => {
    const matching: Product[] = products.filter((p) => matchesQuery(p, query));
    const count = (key: "category" | "brand") =>
      matching.reduce<Record<string, number>>((acc, p) => {
        acc[p[key]] = (acc[p[key]] ?? 0) + 1;
        return acc;
      }, {});
    return { categories: count("category"), brands: count("brand") };
  }, [products, query]);

  return {
    results,
    visible: results.slice(0, visibleCount),
    total: results.length,
    hasMore: results.length > visibleCount,
    facets,
  };
}
