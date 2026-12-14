import { Heart } from "lucide-react";
import { useShopActions } from "@/hooks/useShopActions";
import { useWishlistStore } from "@/stores/wishlistStore";
import type { Product } from "@/types";
import { cn } from "@/utils/cn";

interface WishlistButtonProps {
  product: Product;
  className?: string;
  variant?: "floating" | "outline";
}

export function WishlistButton({ product, className, variant = "floating" }: WishlistButtonProps) {
  const active = useWishlistStore((s) => s.ids.includes(product.id));
  const { toggleWishlist } = useShopActions();

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(product);
      }}
      className={cn(
        "flex shrink-0 cursor-pointer items-center justify-center rounded-full transition duration-200 active:scale-90",
        variant === "floating"
          ? "h-9 w-9 bg-bg/90 text-ink shadow-sm backdrop-blur hover:bg-bg"
          : "h-13 w-13 border border-line bg-card text-ink hover:border-ink/40",
        className,
      )}
    >
      <Heart
        className={cn("h-[18px] w-[18px] transition", active && "fill-rose-500 text-rose-500")}
        strokeWidth={2}
      />
    </button>
  );
}
