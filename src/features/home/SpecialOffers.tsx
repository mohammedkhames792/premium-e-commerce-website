import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Flame } from "lucide-react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { buttonStyles } from "@/components/ui/Button";
import { useProductsStore } from "@/stores/productsStore";
import { discountPercent } from "@/utils/format";

const endOfDay = (): number => {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d.getTime();
};

function useCountdown() {
  const [left, setLeft] = useState(() => Math.max(0, endOfDay() - Date.now()));
  useEffect(() => {
    const id = window.setInterval(() => setLeft(Math.max(0, endOfDay() - Date.now())), 1000);
    return () => window.clearInterval(id);
  }, []);
  const s = Math.floor(left / 1000);
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60] as const;
}

export function SpecialOffers() {
  const products = useProductsStore((s) => s.products);
  const deals = useMemo(
    () =>
      [...products]
        .filter((p) => p.stock > 0)
        .sort((a, b) => discountPercent(b.price, b.originalPrice) - discountPercent(a.price, a.originalPrice))
        .slice(0, 4),
    [products],
  );
  const [h, m, s] = useCountdown();

  return (
    <section className="container-x pt-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 p-6 sm:p-10 lg:p-12">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-violet-500/30 blur-3xl" />
        <div className="relative mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold tracking-wider text-amber-300 uppercase">
              <Flame className="h-4 w-4" /> Special offers
            </p>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">Today's biggest markdowns</h2>
            <p className="mt-2 text-sm text-indigo-100/80">Deals refresh daily. Use <strong className="text-white">WELCOME10</strong> for an extra 10% off.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2" aria-label="Time left today" role="timer">
              {[
                [h, "hrs"],
                [m, "min"],
                [s, "sec"],
              ].map(([value, label]) => (
                <div key={label} className="w-16 rounded-2xl bg-white/10 py-2.5 text-center backdrop-blur">
                  <div className="font-display text-2xl font-semibold text-white tabular-nums">{String(value).padStart(2, "0")}</div>
                  <div className="text-[10px] tracking-wider text-indigo-200 uppercase">{label}</div>
                </div>
              ))}
            </div>
            <Link to="/shop?sale=1" className={buttonStyles({ className: "bg-white !text-black hover:bg-white/90" })}>
              All offers
            </Link>
          </div>
        </div>
        <div className="relative rounded-3xl bg-bg p-3 sm:p-5">
          <ProductGrid products={deals} columns="wide" />
        </div>
      </div>
    </section>
  );
}
