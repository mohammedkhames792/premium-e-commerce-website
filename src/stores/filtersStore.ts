import { create } from "zustand";
import { DEFAULT_FILTERS, PAGE_SIZE } from "@/constants";
import type { CategoryId, FilterValues, SortOption, ViewMode } from "@/types";

interface FiltersState extends FilterValues {
  sort: SortOption;
  view: ViewMode;
  visibleCount: number;
  setQuery: (query: string) => void;
  toggleCategory: (id: CategoryId) => void;
  toggleBrand: (brand: string) => void;
  toggleColor: (color: string) => void;
  toggleSize: (size: string) => void;
  setPriceRange: (range: [number, number]) => void;
  setMinRating: (rating: number) => void;
  setInStockOnly: (value: boolean) => void;
  setMinDiscount: (value: number) => void;
  setSort: (sort: SortOption) => void;
  setView: (view: ViewMode) => void;
  loadMore: () => void;
  applyPreset: (preset: Partial<FilterValues> & { sort?: SortOption }) => void;
  clearAll: () => void;
}

const toggle = <T,>(list: T[], value: T): T[] =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

export const useFiltersStore = create<FiltersState>()((set) => {
  // every filter change resets pagination
  const update = (patch: Partial<FiltersState>) => set({ ...patch, visibleCount: PAGE_SIZE });

  return {
    ...DEFAULT_FILTERS,
    sort: "featured",
    view: "grid",
    visibleCount: PAGE_SIZE,
    setQuery: (query) => update({ query }),
    toggleCategory: (id) => set((s) => ({ categories: toggle(s.categories, id), visibleCount: PAGE_SIZE })),
    toggleBrand: (brand) => set((s) => ({ brands: toggle(s.brands, brand), visibleCount: PAGE_SIZE })),
    toggleColor: (color) => set((s) => ({ colors: toggle(s.colors, color), visibleCount: PAGE_SIZE })),
    toggleSize: (size) => set((s) => ({ sizes: toggle(s.sizes, size), visibleCount: PAGE_SIZE })),
    setPriceRange: (priceRange) => update({ priceRange }),
    setMinRating: (minRating) => update({ minRating }),
    setInStockOnly: (inStockOnly) => update({ inStockOnly }),
    setMinDiscount: (minDiscount) => update({ minDiscount }),
    setSort: (sort) => update({ sort }),
    setView: (view) => set({ view }),
    loadMore: () => set((s) => ({ visibleCount: s.visibleCount + PAGE_SIZE })),
    applyPreset: (preset) => update({ ...DEFAULT_FILTERS, sort: "featured", ...preset }),
    clearAll: () => update({ ...DEFAULT_FILTERS }),
  };
});
