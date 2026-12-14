import { Link } from "react-router-dom";
import { ChevronRight, Heart, Moon, Package, Sun } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { CATEGORIES } from "@/constants";
import { useUIStore } from "@/stores/uiStore";
import { Logo } from "./Logo";

export function MobileMenu() {
  const open = useUIStore((s) => s.mobileMenuOpen);
  const setOpen = useUIStore((s) => s.setMobileMenuOpen);
  const theme = useUIStore((s) => s.theme);
  const toggleTheme = useUIStore((s) => s.toggleTheme);
  const close = () => setOpen(false);

  const row = "flex items-center justify-between rounded-xl px-3 py-3.5 text-base font-semibold text-ink transition hover:bg-surface";

  return (
    <Drawer open={open} onClose={close} side="left" title={<Logo onClick={close} />} className="max-w-xs">
      <nav className="space-y-6 p-4" aria-label="Mobile">
        <div>
          <p className="px-3 pb-2 text-xs font-bold tracking-wider text-muted uppercase">Shop</p>
          <Link to="/shop" onClick={close} className={row}>
            All products <ChevronRight className="h-4 w-4 text-muted" />
          </Link>
          {CATEGORIES.map((c) => (
            <Link key={c.id} to={`/shop?category=${c.id}`} onClick={close} className={row}>
              <span className="flex items-center gap-3">
                <img src={c.image} alt="" className="h-9 w-9 rounded-lg object-cover" />
                {c.name}
              </span>
              <ChevronRight className="h-4 w-4 text-muted" />
            </Link>
          ))}
          <Link to="/shop?sale=1" onClick={close} className={`${row} text-rose-500`}>
            Sale <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div>
          <p className="px-3 pb-2 text-xs font-bold tracking-wider text-muted uppercase">Your space</p>
          <Link to="/wishlist" onClick={close} className={row}>
            <span className="flex items-center gap-3"><Heart className="h-5 w-5" /> Wishlist</span>
          </Link>
          <Link to="/orders" onClick={close} className={row}>
            <span className="flex items-center gap-3"><Package className="h-5 w-5" /> Order history</span>
          </Link>
          <button onClick={toggleTheme} className={`${row} w-full cursor-pointer`}>
            <span className="flex items-center gap-3">
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              {theme === "dark" ? "Light" : "Dark"} theme
            </span>
          </button>
        </div>
      </nav>
    </Drawer>
  );
}
