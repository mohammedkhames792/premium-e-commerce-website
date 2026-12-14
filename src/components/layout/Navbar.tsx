import { Link } from "react-router-dom";
import { Heart, Menu, Moon, Package, ShoppingBag, Sun } from "lucide-react";
import { NAV_LINKS } from "@/constants";
import { useCartCount } from "@/hooks/useCart";
import { useUIStore } from "@/stores/uiStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import { CountBadge } from "./CountBadge";
import { Logo } from "./Logo";
import { SearchBar } from "./SearchBar";

const iconBtn =
  "relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-ink transition hover:bg-surface";

export function Navbar() {
  const cartCount = useCartCount();
  const wishlistCount = useWishlistStore((s) => s.ids.length);
  const theme = useUIStore((s) => s.theme);
  const toggleTheme = useUIStore((s) => s.toggleTheme);
  const setCartOpen = useUIStore((s) => s.setCartOpen);
  const setMobileMenuOpen = useUIStore((s) => s.setMobileMenuOpen);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-xl">
      <div className="container-x">
        <div className="flex h-16 items-center gap-2 sm:gap-4 lg:h-[72px]">
          <button className={`${iconBtn} -ml-2 lg:hidden`} onClick={() => setMobileMenuOpen(true)} aria-label="Open menu">
            <Menu className="h-6 w-6" />
          </button>
          <Logo />

          <SearchBar className="mx-4 hidden max-w-xl flex-1 lg:block xl:mx-8" />

          <div className="ml-auto flex items-center gap-0.5 sm:gap-1">
            <button className={iconBtn} onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <Link to="/orders" className={`${iconBtn} hidden sm:flex`} aria-label="Order history">
              <Package className="h-5 w-5" />
            </Link>
            <Link to="/wishlist" className={iconBtn} aria-label={`Wishlist, ${wishlistCount} items`}>
              <Heart className="h-5 w-5" />
              <CountBadge count={wishlistCount} />
            </Link>
            <button className={iconBtn} onClick={() => setCartOpen(true)} aria-label={`Open cart, ${cartCount} items`}>
              <ShoppingBag className="h-5 w-5" />
              <CountBadge count={cartCount} />
            </button>
          </div>
        </div>

        <div className="pb-3 lg:hidden">
          <SearchBar />
        </div>
      </div>

      <nav className="hidden border-t border-line lg:block" aria-label="Main">
        <ul className="container-x flex h-12 items-center justify-center gap-5 xl:gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`relative text-sm font-semibold transition after:absolute after:inset-x-0 after:-bottom-[15px] after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition hover:text-brand hover:after:scale-x-100 ${
                  link.label === "Sale" ? "text-rose-500" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
