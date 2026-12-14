import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Clock, Search, Tag, TrendingUp, X } from "lucide-react";
import { CATEGORIES, TRENDING_SEARCHES } from "@/constants";
import { BRANDS } from "@/data/products";
import { useFiltersStore } from "@/stores/filtersStore";
import { useProductsStore } from "@/stores/productsStore";
import { useSearchStore } from "@/stores/searchStore";
import { matchesQuery } from "@/utils/catalog";
import { cn } from "@/utils/cn";
import { formatCurrency } from "@/utils/format";

export function SearchBar({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const navigate = useNavigate();
  const location = useLocation();
  const products = useProductsStore((s) => s.products);
  const activeQuery = useFiltersStore((s) => s.query);
  const setQuery = useFiltersStore((s) => s.setQuery);
  const { recent, addRecent, removeRecent, clearRecent } = useSearchStore();

  const [value, setValue] = useState(activeQuery);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => setValue(activeQuery), [activeQuery]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const term = value.trim();
  const suggestions = useMemo(() => {
    if (!term) return null;
    const t = term.toLowerCase();
    return {
      products: products.filter((p) => matchesQuery(p, term)).slice(0, 5),
      brands: BRANDS.filter((b) => b.toLowerCase().includes(t)).slice(0, 3),
      categories: CATEGORIES.filter((c) => c.name.toLowerCase().includes(t)).slice(0, 3),
    };
  }, [term, products]);

  const go = (to: string) => {
    setOpen(false);
    onNavigate?.();
    navigate(to);
  };

  const search = (raw: string) => {
    const q = raw.trim();
    if (q) addRecent(q);
    setValue(q);
    go(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    search(value);
  };

  const clear = () => {
    setValue("");
    setQuery("");
    if (location.pathname === "/shop" && location.search) navigate("/shop");
  };

  const rowClass =
    "flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-ink transition hover:bg-surface";

  return (
    <div ref={wrapRef} className={cn("relative", className)}>
      <form onSubmit={onSubmit} role="search" className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search products, brands, categories…"
          aria-label="Search products"
          autoComplete="off"
          className="h-11 w-full rounded-full border border-line bg-surface pr-20 pl-11 text-sm text-ink transition outline-none placeholder:text-muted focus:border-brand focus:bg-bg focus:ring-4 focus:ring-brand/10"
        />
        {value && (
          <button
            type="button"
            onClick={clear}
            aria-label="Clear search"
            className="absolute top-1/2 right-11 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-line hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <button
          type="submit"
          aria-label="Search"
          className="absolute top-1/2 right-1.5 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-brand text-white transition hover:brightness-110"
        >
          <Search className="h-4 w-4" />
        </button>
      </form>

      {open && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 max-h-[70vh] overflow-y-auto rounded-2xl border border-line bg-bg p-2 shadow-2xl">
          {!suggestions ? (
            <div className="p-1">
              {recent.length > 0 && (
                <div className="mb-2">
                  <div className="flex items-center justify-between px-3 py-1.5">
                    <span className="text-xs font-bold tracking-wider text-muted uppercase">Recent searches</span>
                    <button onClick={clearRecent} className="cursor-pointer text-xs font-semibold text-brand hover:underline">
                      Clear all
                    </button>
                  </div>
                  {recent.map((r) => (
                    <div key={r} className="group flex items-center">
                      <button className={rowClass} onClick={() => search(r)}>
                        <Clock className="h-4 w-4 text-muted" /> {r}
                      </button>
                      <button
                        onClick={() => removeRecent(r)}
                        aria-label={`Remove ${r} from recent searches`}
                        className="mr-1 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-surface hover:text-ink"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <div className="px-3 py-1.5 text-xs font-bold tracking-wider text-muted uppercase">Trending now</div>
              <div className="flex flex-wrap gap-2 px-3 pb-2">
                {TRENDING_SEARCHES.map((t) => (
                  <button
                    key={t}
                    onClick={() => search(t)}
                    className="flex cursor-pointer items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm text-ink transition hover:border-brand hover:text-brand"
                  >
                    <TrendingUp className="h-3.5 w-3.5" /> {t}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              {suggestions.categories.map((c) => (
                <button key={c.id} className={rowClass} onClick={() => go(`/shop?category=${c.id}`)}>
                  <Tag className="h-4 w-4 text-brand" />
                  <span>
                    Category: <strong>{c.name}</strong>
                  </span>
                </button>
              ))}
              {suggestions.brands.map((b) => (
                <button key={b} className={rowClass} onClick={() => search(b)}>
                  <Tag className="h-4 w-4 text-accent" />
                  <span>
                    Brand: <strong>{b}</strong>
                  </span>
                </button>
              ))}
              {suggestions.products.map((p) => (
                <button
                  key={p.id}
                  className={rowClass}
                  onClick={() => {
                    addRecent(p.name);
                    go(`/product/${p.id}`);
                  }}
                >
                  <img src={p.images[0]} alt="" className="h-11 w-11 rounded-lg object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{p.name}</span>
                    <span className="text-xs text-muted">{p.brand}</span>
                  </span>
                  <span className="text-sm font-semibold">{formatCurrency(p.price)}</span>
                </button>
              ))}
              {suggestions.products.length === 0 && suggestions.brands.length === 0 && suggestions.categories.length === 0 && (
                <p className="px-3 py-4 text-sm text-muted">No matches for “{term}”. Try a different keyword.</p>
              )}
              <button
                className={cn(rowClass, "mt-1 border-t border-line font-semibold text-brand")}
                onClick={() => search(term)}
              >
                <Search className="h-4 w-4" /> See all results for “{term}”
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
