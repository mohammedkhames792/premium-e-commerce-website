import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CATEGORIES } from "@/constants";
import { useProductsStore } from "@/stores/productsStore";

export function CategoryGrid() {
  const products = useProductsStore((s) => s.products);
  return (
    <section className="container-x pt-20">
      <SectionHeading eyebrow="Shop by category" title="Find your next favourite" linkTo="/shop" linkLabel="Shop all" />
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
        {CATEGORIES.map((c) => (
          <Link
            key={c.id}
            to={`/shop?category=${c.id}`}
            className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface sm:aspect-[5/6]"
          >
            <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-6">
              <div>
                <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">{c.name}</h3>
                <p className="mt-0.5 text-xs text-white/80 sm:text-sm">
                  {c.tagline} · {products.filter((p) => p.category === c.id).length} items
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black transition group-hover:bg-brand group-hover:text-white">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
