import type { Product, ViewMode } from "@/types";
import { cn } from "@/utils/cn";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  view?: ViewMode;
  columns?: "default" | "wide";
}

export function ProductGrid({ products, view = "grid", columns = "default" }: ProductGridProps) {
  return (
    <div
      className={cn(
        view === "list"
          ? "flex flex-col gap-4"
          : columns === "wide"
            ? "grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4"
            : "grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3",
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} view={view} />
      ))}
    </div>
  );
}
