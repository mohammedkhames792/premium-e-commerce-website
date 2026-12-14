import { ChevronDown, LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import { SORT_OPTIONS } from "@/constants";
import { useFiltersStore } from "@/stores/filtersStore";
import { useUIStore } from "@/stores/uiStore";
import type { SortOption } from "@/types";
import { cn } from "@/utils/cn";

export function CatalogToolbar({ total, shown }: { total: number; shown: number }) {
  const sort = useFiltersStore((s) => s.sort);
  const setSort = useFiltersStore((s) => s.setSort);
  const view = useFiltersStore((s) => s.view);
  const setView = useFiltersStore((s) => s.setView);
  const setFiltersOpen = useUIStore((s) => s.setFiltersOpen);

  const toggle = (active: boolean) =>
    cn(
      "flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition",
      active ? "bg-ink text-bg" : "text-muted hover:text-ink",
    );

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-muted" aria-live="polite">
        <span className="font-bold text-ink">{total}</span> {total === 1 ? "product" : "products"}
        {total > 0 && shown < total && <> · showing {shown}</>}
      </p>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setFiltersOpen(true)}
          className="flex h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-card px-4 text-sm font-semibold text-ink transition hover:bg-surface lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </button>
        <div className="relative">
          <label htmlFor="sort" className="sr-only">Sort products</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="h-11 cursor-pointer appearance-none rounded-full border border-line bg-card pr-10 pl-4 text-sm font-semibold text-ink outline-none focus:border-brand"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
        </div>
        <div className="hidden items-center rounded-full border border-line bg-card p-0.5 sm:flex" role="group" aria-label="View mode">
          <button className={toggle(view === "grid")} onClick={() => setView("grid")} aria-label="Grid view" aria-pressed={view === "grid"}>
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button className={toggle(view === "list")} onClick={() => setView("list")} aria-label="List view" aria-pressed={view === "list"}>
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
