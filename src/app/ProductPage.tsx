import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { PackageSearch, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { ProductCarousel } from "@/components/product/ProductCarousel";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductPurchasePanel } from "@/components/product/ProductPurchasePanel";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonStyles } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { PriceTag } from "@/components/ui/PriceTag";
import { Rating } from "@/components/ui/Rating";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CATEGORIES } from "@/constants";
import { ReviewsSection } from "@/features/reviews/ReviewsSection";
import { useProductsStore } from "@/stores/productsStore";
import { discountPercent } from "@/utils/format";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const products = useProductsStore((s) => s.products);
  const recentlyViewed = useProductsStore((s) => s.recentlyViewed);
  const addRecentlyViewed = useProductsStore((s) => s.addRecentlyViewed);
  const product = products.find((p) => p.id === id);

  useEffect(() => {
    if (product) addRecentlyViewed(product.id);
  }, [product, addRecentlyViewed]);

  const related = useMemo(
    () => (product ? products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4) : []),
    [products, product],
  );
  const recent = useMemo(
    () =>
      recentlyViewed
        .filter((rid) => rid !== product?.id)
        .map((rid) => products.find((p) => p.id === rid))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
        .slice(0, 8),
    [recentlyViewed, products, product],
  );

  if (!product) {
    return (
      <div className="container-x py-16">
        <EmptyState
          icon={PackageSearch}
          title="Product not found"
          description="This product may have been moved or no longer exists."
          action={<Link to="/shop" className={buttonStyles({ size: "lg" })}>Browse all products</Link>}
        />
      </div>
    );
  }

  const category = CATEGORIES.find((c) => c.id === product.category);
  const pct = discountPercent(product.price, product.originalPrice);

  return (
    <div className="container-x py-8 lg:py-10">
      <Breadcrumbs
        items={[
          { label: "Shop", to: "/shop" },
          { label: category?.name ?? "Category", to: `/shop?category=${product.category}` },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-14">
        <ProductGallery key={product.id} images={product.images} alt={product.name} />

        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-brand uppercase">{product.brand}</p>
          <h1 className="mt-2 font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl">{product.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Rating value={product.rating} count={product.reviewCount} size={16} className="text-sm" />
            <a href="#reviews" onClick={(e) => { e.preventDefault(); document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" }); }} className="text-sm font-semibold text-brand hover:underline">
              Read reviews
            </a>
          </div>

          <div className="mt-5">
            <PriceTag price={product.price} originalPrice={product.originalPrice} size="lg" showBadge />
            {pct > 0 && <p className="mt-1 text-xs text-muted">You save ${(product.originalPrice - product.price).toFixed(2)} vs. the original price.</p>}
          </div>

          <p className="mt-5 leading-relaxed text-muted">{product.description}</p>

          <div className="my-7 border-y border-line py-7">
            <ProductPurchasePanel key={product.id} product={product} />
          </div>

          <div className="space-y-0 divide-y divide-line rounded-2xl border border-line">
            <details open className="group p-5">
              <summary className="cursor-pointer list-none text-sm font-bold text-ink [&::-webkit-details-marker]:hidden">Highlights</summary>
              <ul className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-2">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /> {h}
                  </li>
                ))}
              </ul>
            </details>
            <details className="group p-5">
              <summary className="cursor-pointer list-none text-sm font-bold text-ink [&::-webkit-details-marker]:hidden">Shipping & returns</summary>
              <div className="mt-3 space-y-3 text-sm text-muted">
                <p className="flex items-center gap-3"><Truck className="h-5 w-5 shrink-0 text-brand" /> Standard shipping 4–6 days, free over $100. Express 1–2 days.</p>
                <p className="flex items-center gap-3"><RotateCcw className="h-5 w-5 shrink-0 text-brand" /> Free 30-day returns on unworn items.</p>
                <p className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-brand" /> 2-year warranty against manufacturing defects.</p>
              </div>
            </details>
          </div>
        </div>
      </div>

      <ReviewsSection key={`rev-${product.id}`} product={product} />

      {related.length > 0 && (
        <section className="pt-20">
          <SectionHeading eyebrow="You may also like" title="Related products" linkTo={`/shop?category=${product.category}`} linkLabel={`More ${category?.name ?? ""}`} />
          <ProductGrid products={related} columns="wide" />
        </section>
      )}

      {recent.length > 0 && (
        <section className="pt-20">
          <SectionHeading eyebrow="Pick up where you left off" title="Recently viewed" />
          <ProductCarousel products={recent} />
        </section>
      )}
    </div>
  );
}
