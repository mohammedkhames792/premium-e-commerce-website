import { X } from "lucide-react";
import { CATEGORIES, DEFAULT_FILTERS, DISCOUNT_OPTIONS } from "@/constants";
import { useFiltersStore } from "@/stores/filtersStore";
import { formatCurrency } from "@/utils/format";

interface Chip {
  id: string;
  label: string;
  onRemove: () => void;
}

export function ActiveFilters() {
  const f = useFiltersStore();

  const chips: Chip[] = [];
  if (f.query) chips.push({ id: "q", label: `Search: “${f.query}”`, onRemove: () => f.setQuery("") });
  f.categories.forEach((id) =>
    chips.push({ id: `c-${id}`, label: CATEGORIES.find((c) => c.id === id)?.name ?? id, onRemove: () => f.toggleCategory(id) }),
  );
  f.brands.forEach((b) => chips.push({ id: `b-${b}`, label: b, onRemove: () => f.toggleBrand(b) }));
  if (f.priceRange[0] !== DEFAULT_FILTERS.priceRange[0] || f.priceRange[1] !== DEFAULT_FILTERS.priceRange[1]) {
    chips.push({
      id: "price",
      label: `${formatCurrency(f.priceRange[0])} – ${formatCurrency(f.priceRange[1])}`,
      onRemove: () => f.setPriceRange(DEFAULT_FILTERS.priceRange),
    });
  }
  if (f.minRating) chips.push({ id: "rating", label: `${f.minRating}★ & up`, onRemove: () => f.setMinRating(0) });
  if (f.inStockOnly) chips.push({ id: "stock", label: "In stock", onRemove: () => f.setInStockOnly(false) });
  if (f.minDiscount) {
    chips.push({
      id: "discount",
      label: DISCOUNT_OPTIONS.find((o) => o.value === f.minDiscount)?.label ?? "Discounted",
      onRemove: () => f.setMinDiscount(0),
    });
  }
  f.colors.forEach((c) => chips.push({ id: `col-${c}`, label: `Color: ${c}`, onRemove: () => f.toggleColor(c) }));
  f.sizes.forEach((s) => chips.push({ id: `s-${s}`, label: `Size: ${s}`, onRemove: () => f.toggleSize(s) }));

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Active filters">
      {chips.map((chip) => (
        <span key={chip.id} className="inline-flex items-center gap-1 rounded-full bg-brand-soft py-1 pr-1 pl-3.5 text-xs font-semibold text-brand">
          {chip.label}
          <button
            onClick={chip.onRemove}
            aria-label={`Remove filter ${chip.label}`}
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition hover:bg-brand/15"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </span>
      ))}
      <button onClick={f.clearAll} className="cursor-pointer px-2 text-xs font-bold text-ink underline underline-offset-4 hover:text-brand">
        Clear all
      </button>
    </div>
  );
}
