import { ProductCarousel } from "@/components/product/ProductCarousel";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Product } from "@/types";

interface ProductShowcaseProps {
  eyebrow: string;
  title: string;
  description?: string;
  products: Product[];
  linkTo: string;
  layout?: "carousel" | "grid";
  tinted?: boolean;
}

export function ProductShowcase({ eyebrow, title, description, products, linkTo, layout = "carousel", tinted }: ProductShowcaseProps) {
  return (
    <section className={tinted ? "mt-20 bg-surface py-20" : "container-x pt-20"}>
      <div className={tinted ? "container-x" : undefined}>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} linkTo={linkTo} />
        {layout === "carousel" ? <ProductCarousel products={products} /> : <ProductGrid products={products} columns="wide" />}
      </div>
    </section>
  );
}
