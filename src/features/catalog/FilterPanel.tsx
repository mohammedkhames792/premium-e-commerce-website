import type { ReactNode } from "react";
import { ChevronDown, Check } from "lucide-react";
import { Stars } from "@/components/ui/Rating";
import { ALL_SIZES, CATEGORIES, DISCOUNT_OPTIONS, PRICE_BOUNDS } from "@/constants";
import { BRANDS, COLOR_OPTIONS } from "@/data/products";
import { useFiltersStore } from "@/stores/filtersStore";
import { cn } from "@/utils/cn";
import { formatCurrency } from "@/utils/format";

function Section({ title, children, defaultOpen = true }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen} className="group border-b border-line py-5 first:pt-0 last:border-0">
      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-bold text-ink [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown className="h-4 w-4 text-muted transition group-open:rotate-180" />
      </summary>
      <div className="mt-4">{children}</div>
    </details>
  );
}

function CheckRow({ checked, onChange, label, count }: { checked: boolean; onChange: () => void; label: string; count?: number }) {
  return (
    <label className="flex min-h-8 cursor-pointer items-center gap-3 text-sm text-ink">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 cursor-pointer rounded" />
      <span className="flex-1">{label}</span>
      {count !== undefined && <span className="text-xs text-muted">{count}</span>}
    </label>
  );
}

interface FilterPanelProps {
  facets: { categories: Record<string, number>; brands: Record<string, number> };
}

export function FilterPanel({ facets }: FilterPanelProps) {
  const f = useFiltersStore();
  const [minP, maxP] = f.priceRange;

  return (
    <div>
      <Section title="Category">
        <div className="space-y-1">
          {CATEGORIES.map((c) => (
            <CheckRow
              key={c.id}
              label={c.name}
              count={facets.categories[c.id] ?? 0}
              checked={f.categories.includes(c.id)}
              onChange={() => f.toggleCategory(c.id)}
            />
          ))}
        </div>
      </Section>

      <Section title="Brand" defaultOpen={false}>
        <div className="max-h-56 space-y-1 overflow-y-auto pr-1">
          {BRANDS.map((b) => (
            <CheckRow key={b} label={b} count={facets.brands[b] ?? 0} checked={f.brands.includes(b)} onChange={() => f.toggleBrand(b)} />
          ))}
        </div>
      </Section>

      <Section title="Price range">
        <div className="mb-3 flex items-center justify-between text-sm font-semibold text-ink">
          <span>{formatCurrency(minP)}</span>
          <span className="text-muted">—</span>
          <span>{formatCurrency(maxP)}{maxP >= PRICE_BOUNDS[1] ? "+" : ""}</span>
        </div>
        <label className="block text-xs text-muted">
          Min
          <input
            type="range"
            min={PRICE_BOUNDS[0]}
            max={PRICE_BOUNDS[1]}
            step={5}
            value={minP}
            onChange={(e) => f.setPriceRange([Math.min(Number(e.target.value), maxP), maxP])}
            className="mt-1 w-full cursor-pointer"
            aria-label="Minimum price"
          />
        </label>
        <label className="mt-2 block text-xs text-muted">
          Max
          <input
            type="range"
            min={PRICE_BOUNDS[0]}
            max={PRICE_BOUNDS[1]}
            step={5}
            value={maxP}
            onChange={(e) => f.setPriceRange([minP, Math.max(Number(e.target.value), minP)])}
            className="mt-1 w-full cursor-pointer"
            aria-label="Maximum price"
          />
        </label>
      </Section>

      <Section title="Rating">
        <div className="space-y-1">
          {[0, 4.5, 4, 3].map((r) => (
            <label key={r} className="flex min-h-8 cursor-pointer items-center gap-3 text-sm text-ink">
              <input type="radio" name="rating" checked={f.minRating === r} onChange={() => f.setMinRating(r)} className="h-4 w-4 cursor-pointer" />
              {r === 0 ? (
                "Any rating"
              ) : (
                <span className="flex items-center gap-2">
                  <Stars value={r} size={14} /> <span className="text-muted">{r}+ & up</span>
                </span>
              )}
            </label>
          ))}
        </div>
      </Section>

      <Section title="Availability">
        <CheckRow label="In stock only" checked={f.inStockOnly} onChange={() => f.setInStockOnly(!f.inStockOnly)} />
      </Section>

      <Section title="Discount">
        <div className="space-y-1">
          {DISCOUNT_OPTIONS.map((o) => (
            <label key={o.value} className="flex min-h-8 cursor-pointer items-center gap-3 text-sm text-ink">
              <input type="radio" name="discount" checked={f.minDiscount === o.value} onChange={() => f.setMinDiscount(o.value)} className="h-4 w-4 cursor-pointer" />
              {o.label}
            </label>
          ))}
        </div>
      </Section>

      <Section title="Color" defaultOpen={false}>
        <div className="flex flex-wrap gap-2.5">
          {COLOR_OPTIONS.map((c) => {
            const active = f.colors.includes(c.name);
            return (
              <button
                key={c.name}
                type="button"
                title={c.name}
                aria-label={c.name}
                aria-pressed={active}
                onClick={() => f.toggleColor(c.name)}
                className={cn(
                  "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 p-0.5 transition",
                  active ? "border-brand" : "border-transparent hover:border-line",
                )}
              >
                <span className="flex h-full w-full items-center justify-center rounded-full border border-black/10" style={{ backgroundColor: c.hex }}>
                  {active && <Check className="h-3.5 w-3.5 text-white mix-blend-difference" />}
                </span>
              </button>
            );
          })}
        </div>
      </Section>

      <Section title="Size" defaultOpen={false}>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={f.sizes.includes(s)}
              onClick={() => f.toggleSize(s)}
              className={cn(
                "h-9 min-w-11 cursor-pointer rounded-lg border px-2.5 text-xs font-semibold transition",
                f.sizes.includes(s) ? "border-ink bg-ink text-bg" : "border-line text-ink hover:border-ink/50",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </Section>
    </div>
  );
}
