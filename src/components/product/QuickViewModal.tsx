import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { PriceTag } from "@/components/ui/PriceTag";
import { Rating } from "@/components/ui/Rating";
import { useProductsStore } from "@/stores/productsStore";
import { useUIStore } from "@/stores/uiStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import type { Product } from "@/types";
import { ProductPurchasePanel } from "./ProductPurchasePanel";

function QuickViewContent({ product, moveFromWishlist, onClose }: { product: Product; moveFromWishlist: boolean; onClose: () => void }) {
  const [active, setActive] = useState(0);
  const removeFromWishlist = useWishlistStore((s) => s.remove);

  return (
    <div className="grid md:grid-cols-2">
      <div className="p-4 sm:p-6 md:pr-3">
        <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-surface">
          <img src={product.images[active]} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div className="mt-3 flex gap-2">
          {product.images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              className={`h-16 w-14 cursor-pointer overflow-hidden rounded-lg border-2 ${i === active ? "border-brand" : "border-transparent opacity-70"}`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4 p-5 sm:p-8 md:pl-3">
        <div>
          <p className="text-xs font-semibold tracking-wider text-muted uppercase">{product.brand}</p>
          <h2 className="mt-1 pr-10 font-display text-2xl font-semibold text-ink">{product.name}</h2>
          <Rating value={product.rating} count={product.reviewCount} className="mt-2" />
        </div>
        <PriceTag price={product.price} originalPrice={product.originalPrice} size="lg" showBadge />
        <p className="line-clamp-3 text-sm leading-relaxed text-muted">{product.description}</p>
        <ProductPurchasePanel
          product={product}
          onAdded={() => {
            if (moveFromWishlist) removeFromWishlist(product.id);
            onClose();
          }}
        />
        <Link
          to={`/product/${product.id}`}
          onClick={onClose}
          className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
        >
          View full details <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export function QuickViewModal() {
  const quickView = useUIStore((s) => s.quickView);
  const close = useUIStore((s) => s.closeQuickView);
  const product = useProductsStore((s) => s.products.find((p) => p.id === quickView?.productId));

  return (
    <Modal open={Boolean(quickView && product)} onClose={close} label="Quick view">
      {quickView && product && (
        <QuickViewContent key={product.id} product={product} moveFromWishlist={quickView.moveFromWishlist} onClose={close} />
      )}
    </Modal>
  );
}
