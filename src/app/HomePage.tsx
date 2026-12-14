import { useMemo } from "react";
import { CategoryGrid } from "@/features/home/CategoryGrid";
import { Hero } from "@/features/home/Hero";
import { Newsletter } from "@/features/home/Newsletter";
import { ProductShowcase } from "@/features/home/ProductShowcase";
import { PromoBanners } from "@/features/home/PromoBanners";
import { SpecialOffers } from "@/features/home/SpecialOffers";
import { Testimonials } from "@/features/home/Testimonials";
import { useProductsStore } from "@/stores/productsStore";
import { sortProducts } from "@/utils/catalog";

export default function HomePage() {
  const products = useProductsStore((s) => s.products);

  const { trending, bestSellers, newArrivals } = useMemo(
    () => ({
      trending: sortProducts(products.filter((p) => p.featured), "rating").slice(0, 10),
      bestSellers: sortProducts(products.filter((p) => p.bestSeller), "best-selling").slice(0, 8),
      newArrivals: sortProducts(products, "newest").slice(0, 10),
    }),
    [products],
  );

  return (
    <>
      <Hero />
      <CategoryGrid />
      <ProductShowcase
        eyebrow="Trending now"
        title="What everyone's adding to cart"
        description="Our most-loved picks this season, chosen by customers and editors alike."
        products={trending}
        linkTo="/shop?sort=featured"
      />
      <PromoBanners />
      <ProductShowcase
        tinted
        layout="grid"
        eyebrow="Best sellers"
        title="Customer favourites"
        description="The pieces that keep selling out — and keep earning five stars."
        products={bestSellers}
        linkTo="/shop?sort=best-selling"
      />
      <SpecialOffers />
      <ProductShowcase
        eyebrow="New arrivals"
        title="Just landed"
        description="Fresh drops from the brands you love."
        products={newArrivals}
        linkTo="/shop?sort=newest"
      />
      <Testimonials />
      <Newsletter />
    </>
  );
}
