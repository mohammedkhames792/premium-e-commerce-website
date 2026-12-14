import { CATEGORIES } from "@/constants";
import type { FilterValues, Product, SortOption } from "@/types";
import { discountPercent } from "./format";

export const availableStock = (product: Product, sold: Record<string, number>): number =>
  Math.max(0, product.stock - (sold[product.id] ?? 0));

const categoryName = (id: string) => CATEGORIES.find((c) => c.id === id)?.name ?? id;

export const matchesQuery = (product: Product, query: string): boolean => {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;
  const haystack = `${product.name} ${product.brand} ${categoryName(product.category)} ${product.category} ${product.colors
    .map((c) => c.name)
    .join(" ")}`.toLowerCase();
  return tokens.every((t) => haystack.includes(t));
};

export const filterProducts = (
  products: Product[],
  f: FilterValues,
  sold: Record<string, number>,
): Product[] =>
  products.filter((p) => {
    if (!matchesQuery(p, f.query)) return false;
    if (f.categories.length && !f.categories.includes(p.category)) return false;
    if (f.brands.length && !f.brands.includes(p.brand)) return false;
    if (p.price < f.priceRange[0] || p.price > f.priceRange[1]) return false;
    if (f.minRating && p.rating < f.minRating) return false;
    if (f.inStockOnly && availableStock(p, sold) <= 0) return false;
    if (f.minDiscount && discountPercent(p.price, p.originalPrice) < f.minDiscount) return false;
    if (f.colors.length && !p.colors.some((c) => f.colors.includes(c.name))) return false;
    if (f.sizes.length && !p.sizes.some((s) => f.sizes.includes(s))) return false;
    return true;
  });

export const sortProducts = (products: Product[], sort: SortOption): Product[] => {
  const list = [...products];
  switch (sort) {
    case "newest":
      return list.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "rating":
      return list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "best-selling":
      return list.sort((a, b) => b.soldCount - a.soldCount);
    case "featured":
    default:
      return list.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          Number(b.bestSeller) - Number(a.bestSeller) ||
          b.rating - a.rating,
      );
  }
};

export const requiresOptions = (product: Product): boolean =>
  product.sizes.length > 0 || product.colors.length > 1;

export const makeCartKey = (productId: string, color: string, size: string | null): string =>
  `${productId}|${color}|${size ?? "-"}`;
