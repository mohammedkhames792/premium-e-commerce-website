import { useEffect } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { SearchX } from "lucide-react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { EmptyState } from "@/components/ui/EmptyState";
import { CATEGORIES, SORT_OPTIONS } from "@/constants";
import { ActiveFilters } from "@/features/catalog/ActiveFilters";
import { CatalogToolbar } from "@/features/catalog/CatalogToolbar";
import { FilterPanel } from "@/features/catalog/FilterPanel";
import { useCatalog } from "@/hooks/useCatalog";
import { useFiltersStore } from "@/stores/filtersStore";
import { useUIStore } from "@/stores/uiStore";
import type { CategoryId, SortOption } from "@/types";

export default function ShopPage() {
  const location = useLocation();
  const [params] = useSearchParams();
  const applyPreset = useFiltersStore((s) => s.applyPreset);
  const clearAll = useFiltersStore((s) => s.clearAll);
  const loadMore = useFiltersStore((s) => s.loadMore);
  const view = useFiltersStore((s) => s.view);
  const query = useFiltersStore((s) => s.query);
  const categories = useFiltersStore((s) => s.categories);
  const filtersOpen = useUIStore((s) => s.filtersOpen);
  const setFiltersOpen = useUIStore((s) => s.setFiltersOpen);
  const { visible, total, hasMore, facets } = useCatalog();

  // Apply URL parameters (category, q, sale, sort) each time the user navigates here.
  useEffect(() => {
    const validCategories = (params.get("category") ?? "")
      .split(",")
      .filter((id): id is CategoryId => CATEGORIES.some((c) => c.id === id));
    const sort = params.get("sort") as SortOption | null;
    applyPreset({
      query: params.get("q") ?? "",
      categories: validCategories,
      minDiscount: params.get("sale") ? 1 : 0,
      sort: sort && SORT_OPTIONS.some((o) => o.value === sort) ? sort : "featured",
    });
  }, [location.key, params, applyPreset]);

  const singleCategory = categories.length === 1 ? CATEGORIES.find((c) => c.id === categories[0]) : undefined;
  const title = query ? `Results for “${query}”` : (singleCategory?.name ?? "All products");
  const subtitle = singleCategory?.tagline ?? "Discover everything we have to offer — filter, sort and find your fit.";

  return (
    <div className="container-x py-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Shop", to: query || singleCategory ? "/shop" : undefined }, ...(query || singleCategory ? [{ label: query ? "Search" : singleCategory!.name }] : [])]} />
      <div className="mt-4 mb-8">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{title}</h1>
        <p className="mt-2 text-muted">{subtitle}</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-32 max-h-[calc(100vh-9rem)] overflow-y-auto pr-3">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-ink">Filters</h2>
              <button onClick={clearAll} className="cursor-pointer text-xs font-bold text-brand hover:underline">Reset</button>
            </div>
            <FilterPanel facets={facets} />
          </div>
        </aside>

        <section aria-label="Products" className="min-w-0 space-y-5">
          <CatalogToolbar total={total} shown={visible.length} />
          <ActiveFilters />

          {total === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No products found"
              description="We couldn't find anything matching your search and filters. Try removing a few filters or searching for something else."
              action={<Button onClick={clearAll}>Clear all filters</Button>}
            />
          ) : (
            <>
              <ProductGrid products={visible} view={view} />
              <div className="flex flex-col items-center gap-3 pt-6">
                <p className="text-sm text-muted">Showing {visible.length} of {total} products</p>
                <div className="h-1.5 w-48 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${(visible.length / total) * 100}%` }} />
                </div>
                {hasMore && (
                  <Button variant="outline" size="lg" onClick={loadMore}>Load more</Button>
                )}
              </div>
            </>
          )}
        </section>
      </div>

      <Drawer
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        side="left"
        title="Filters"
        footer={
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={clearAll}>Clear all</Button>
            <Button onClick={() => setFiltersOpen(false)}>Show {total} results</Button>
          </div>
        }
      >
        <div className="p-5">
          <FilterPanel facets={facets} />
        </div>
      </Drawer>
    </div>
  );
}
